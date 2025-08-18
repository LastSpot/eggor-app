import pytest


@pytest.fixture(scope='session')
def test_user_id() -> str:
	return 'caaa27ba-fd79-4586-981d-0079eda64f57'
