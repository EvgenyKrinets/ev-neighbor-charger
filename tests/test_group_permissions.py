"""Durable opt-in permission backup and conditional restoration."""
import ast
import copy
import unittest
from pathlib import Path
from types import SimpleNamespace as NS
from test_lifecycle import functions

ROOT=Path(__file__).parents[1]

class GroupPermissionTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.users={'neighbor':NS(is_admin=False,groups=[NS(id='users')]),'admin':NS(is_admin=True,groups=[NS(id='admin')])}
        self.stored={'sessions':[{'energy_kwh':3}],'profiles':{'neighbor':{'email':'a@example.com'}}}
        self.changes=[]
        async def get(uid):return self.users.get(uid)
        async def load():return copy.deepcopy(self.stored)
        async def save(value):self.stored=copy.deepcopy(value)
        async def update(user,group_ids):
            if not group_ids:
                self.assertIn('neighbor',self.stored['managed_users'])
            self.changes.append(list(group_ids));user.groups=[NS(id=g) for g in group_ids]
        self.hass=NS(auth=NS(async_get_user=get,async_update_user=update))
        self.data={'managed_users':{},'store':NS(async_load=load,async_save=save)}
        self.ns={};exec(functions(['_restore_legacy_groups','_apply_group_restrictions','_release_group_restrictions'],False),self.ns)
    async def test_backup_precedes_change_and_release_preserves_history(self):
        await self.ns['_apply_group_restrictions'](self.hass,self.data,['neighbor','admin','missing'])
        self.assertEqual(self.changes,[[]]);self.assertEqual(self.users['neighbor'].groups,[])
        await self.ns['_release_group_restrictions'](self.hass,self.data)
        self.assertEqual([g.id for g in self.users['neighbor'].groups],['users'])
        self.assertEqual(self.stored['sessions'],[{'energy_kwh':3}]);self.assertEqual(self.stored['managed_users'],{})
        await self.ns['_release_group_restrictions'](self.hass,self.data)
        self.assertEqual(self.changes,[[],['users']])
    async def test_preserves_subsequent_admin_membership_changes(self):
        await self.ns['_apply_group_restrictions'](self.hass,self.data,['neighbor'])
        self.users['neighbor'].groups=[NS(id='read-only')]
        await self.ns['_release_group_restrictions'](self.hass,self.data)
        self.assertEqual([g.id for g in self.users['neighbor'].groups],['read-only'])
        self.assertEqual(self.changes,[[]])
    async def test_partial_application_failure_rolls_back(self):
        self.users['second']=NS(is_admin=False,groups=[NS(id='second-group')])
        update=self.hass.auth.async_update_user
        async def fail(user,group_ids):
            if user is self.users['second'] and not group_ids:raise RuntimeError('failed')
            await update(user,group_ids)
        self.hass.auth.async_update_user=fail
        with self.assertRaises(RuntimeError):await self.ns['_apply_group_restrictions'](self.hass,self.data,['neighbor','second'])
        self.assertEqual([g.id for g in self.users['neighbor'].groups],['users']);self.assertEqual(self.stored['managed_users'],{})
    def test_new_permission_option_is_false_by_default_and_separate_from_legacy_key(self):
        config=(ROOT/'custom_components/ev_neighbor_charger/config_flow.py').read_text()
        self.assertIn('vol.Required(CONF_MANAGE_USER_GROUPS, default=False)',config)
        self.assertIn('default=data.get(CONF_MANAGE_USER_GROUPS, False)',config)
        source=(ROOT/'custom_components/ev_neighbor_charger/__init__.py').read_text()
        self.assertIn('if settings.get(CONF_MANAGE_USER_GROUPS, False):',source)
        constants=(ROOT/'custom_components/ev_neighbor_charger/const.py').read_text()
        self.assertIn('CONF_MANAGE_USER_GROUPS = "manage_user_groups"',constants)
