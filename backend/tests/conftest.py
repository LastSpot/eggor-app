import pytest


@pytest.fixture(scope='session')
def test_user_id() -> str:
	return '6f7b9532-44f9-4b63-ba36-ac6ed8e29b32'
