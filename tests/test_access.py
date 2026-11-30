import ast
from pathlib import Path
from types import SimpleNamespace
import unittest

class AccessTests(unittest.TestCase):
    def test_only_admin_and_selected_user_authorized(self):
        source=Path(__file__).parents[1]/'custom_components/ev_neighbor_charger/__init__.py'
        setup=next(n for n in ast.parse(source.read_text()).body if isinstance(n,ast.AsyncFunctionDef) and n.name=='async_setup_entry')
        fn=next(n for n in setup.body if isinstance(n,ast.FunctionDef) and n.name=='authorized')
        fn.decorator_list=[]
        settings={'allowed_users':['neighbor']}
        ns={'entry_loaded':lambda:True,'settings':settings,'CONF_USERS':'allowed_users','websocket_api':SimpleNamespace(ERR_UNAUTHORIZED='unauthorized')}
        exec(compile(ast.Module(body=[fn],type_ignores=[]),str(source),'exec'),ns)
        for uid,admin,expected in [('admin',True,True),('neighbor',False,True),('other',False,False)]:
            errors=[]
            conn=SimpleNamespace(user=SimpleNamespace(id=uid,is_admin=admin),send_error=lambda *args:errors.append(args))
            self.assertEqual(ns['authorized'](conn,{'id':1}),expected)
            self.assertEqual(bool(errors),not expected)
        settings['allowed_users']=[]
        conn=SimpleNamespace(user=SimpleNamespace(id='neighbor',is_admin=False),send_error=lambda *args:None)
        self.assertFalse(ns['authorized'](conn,{'id':2}))


class MeterHistoryAccessTests(unittest.IsolatedAsyncioTestCase):
    async def test_meter_samples_follow_existing_scope_and_half_open_period(self):
        from datetime import datetime

        source = Path(__file__).parents[1] / 'custom_components/ev_neighbor_charger/__init__.py'
        setup = next(node for node in ast.parse(source.read_text()).body
                     if isinstance(node, ast.AsyncFunctionDef) and node.name == 'async_setup_entry')
        commands = [node for node in setup.body
                    if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
                    and node.name in ('authorized', 'ws_history_meter')]
        for command in commands:
            command.decorator_list = []

        def record(user_id, start, end):
            return {'user_id': user_id, 'start': start, 'end': end, 'meter_samples': [[start, 10.0]]}

        records = [
            record('neighbor', '2026-11-29T23:00:00+00:00', '2026-11-30T01:00:00+00:00'),
            record('other', '2026-11-30T02:00:00+00:00', '2026-11-30T03:00:00+00:00'),
            record('neighbor', '2026-11-29T22:00:00+00:00', '2026-11-30T00:00:00+00:00'),
            record('neighbor', '2026-11-30T10:00:00+00:00', '2026-11-30T11:00:00+00:00'),
        ]
        namespace = {
            'datetime': datetime, 'data': {'sessions': records}, 'CONF_USERS': 'allowed_users',
            'settings': {'allowed_users': ['neighbor', 'other']}, 'entry_loaded': lambda: True,
            'websocket_api': SimpleNamespace(ERR_UNAUTHORIZED='unauthorized'),
        }
        exec(compile(ast.Module(body=commands, type_ignores=[]), str(source), 'exec'), namespace)
        send = namespace['ws_history_meter']
        msg = {'id': 7, 'start': '2026-11-30T00:00:00Z', 'end': '2026-11-30T10:00:00Z'}

        for user_id, admin, expected in [
            ('admin', True, [0, 1]), ('neighbor', False, [0]), ('other', False, [1]), ('outsider', False, None),
        ]:
            results, errors = [], []
            connection = SimpleNamespace(
                user=SimpleNamespace(id=user_id, is_admin=admin),
                send_result=lambda ident, response: results.append(response),
                send_error=lambda ident, code, message: errors.append(code),
            )
            await send(None, connection, msg)
            if expected is None:
                self.assertEqual(errors, ['unauthorized'])
                self.assertEqual(results, [])
            else:
                self.assertEqual(results, [{
                    records[index]['start']: records[index]['meter_samples'] for index in expected
                }])
                self.assertEqual(errors, [])
                await send(None, connection, {**msg, 'end': msg['start']})
                self.assertEqual(errors, ['invalid_period'])
