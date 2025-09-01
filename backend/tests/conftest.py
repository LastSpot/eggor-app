import pytest


@pytest.fixture(scope='session')
def test_user_id() -> str:
	return '26a8b7fd-3d14-4a01-b991-ed635734ba55'
