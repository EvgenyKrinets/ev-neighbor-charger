"""HACS regressions: old handlers must not act after entry unload/reload."""
import ast
from types import SimpleNamespace as NS
from unittest.mock import AsyncMock
from test_schedule import ScheduleTests, SOURCE


def functions(names, nested=True):
    tree=ast.parse(SOURCE.read_text())
    nodes=next(n for n in tree.body if isinstance(n,ast.AsyncFunctionDef) and n.name=='async_setup_entry').body if nested else tree.body
    selected=[n for n in nodes if isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef)) and n.name in names]
    for n in selected:n.decorator_list=[]
    return compile(ast.Module(body=selected,type_ignores=[]),str(SOURCE),'exec')


class LifecycleTests(ScheduleTests):
    def setUp(self):
        super().setUp()
        self.entry=NS(entry_id='entry')
        self.domain_data={'entry':self.data}
        self.ns.update(entry=self.entry,domain_data=self.domain_data,
                       websocket_api=NS(ERR_UNAUTHORIZED='unauthorized'),CONF_KIOSK_USERS='kiosk',PANEL_PATH='ev-neighbor-charger')
        exec(functions(['entry_loaded','authorized','ws_access','ws_get','ws_subscribe','ws_profile']),self.ns)

    async def test_every_entry_command_refuses_after_unload_and_after_replacement(self):
        for replacement in [None, {'stopped':False}]:
            self.data['stopped']=replacement is None
            self.domain_data['entry']=replacement
            for name,kwargs in [('ws_start',{}),('ws_schedule',{'start_at':'2099-01-01T00:00:00Z'}),('ws_cancel_schedule',{}),('ws_profile',{'email':'a@example.com','language':'en'}),('ws_get',{})]:
                await self.command(name,**kwargs)
                self.assertEqual(self.errors[-1][1],'not_loaded')
            self.ns['ws_subscribe'](self.hass,self.connection,{'id':9})
            self.assertEqual(self.errors[-1][1],'not_loaded')
            await self.command('ws_access')
            self.assertFalse(self.results[-1][1]['restricted'])
            self.assertFalse(self.calls);self.assertIsNone(self.data['reservation'])

    async def test_unload_while_start_is_persisting_does_not_switch_on(self):
        async def persist():self.data['stopped']=True
        self.ns['persist']=persist
        await self.command('ws_start')
        self.assertFalse(self.calls);self.assertIsNone(self.data['active'])
        self.assertEqual(self.errors[-1][1],'start_failed')

    async def test_unload_removes_panel_and_cancels_listeners_and_timer(self):
        calls=[]
        self.hass.data={'charger':{'entry':self.data}}
        self.data.update(unsubs=[lambda:calls.append('listener')],timer=lambda:calls.append('timer'))
        self.ns.update(_release_group_restrictions=AsyncMock(),HomeAssistant=object,DOMAIN='charger',async_dispatcher_send=lambda *a:calls.append('signal'),async_remove_panel=lambda *a:calls.append('panel'))
        exec(functions(['async_unload_entry'],False),self.ns)
        self.assertTrue(await self.ns['async_unload_entry'](self.hass,self.entry))
        self.assertTrue(self.data['stopped']);self.assertNotIn('entry',self.hass.data['charger'])
        self.assertEqual(calls,['signal','listener','timer','panel'])
        self.ns['_release_group_restrictions'].assert_awaited_once_with(self.hass,self.data)

    async def test_legacy_migration_restores_only_unchanged_empty_memberships(self):
        users={
            'empty':NS(is_admin=False,groups=[]),
            'changed':NS(is_admin=False,groups=[NS(id='new')]),
            'admin':NS(is_admin=True,groups=[]),
        }
        self.hass.auth.async_get_user=AsyncMock(side_effect=lambda uid:users.get(uid))
        self.hass.auth.async_update_user=AsyncMock()
        exec(functions(['_restore_legacy_groups'],False),self.ns)
        await self.ns['_restore_legacy_groups'](self.hass,{k:['original'] for k in [*users,'deleted']})
        self.hass.auth.async_update_user.assert_awaited_once_with(users['empty'],group_ids=['original'])
