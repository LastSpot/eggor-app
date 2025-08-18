from app.core.config import get_settings


def test_settings_loading(monkeypatch):
	"""
	Tests if the Settings model correctly loads variables from the environment.
	"""
	# Before running the test, clear the cache on get_settings.
	# This is crucial because get_settings is cached, and we need to ensure
	# our test uses our new mock environment variables, not a cached version.
	get_settings.cache_clear()

	# `monkeypatch` is a pytest fixture that allows you to safely modify
	# environment variables for a single test without affecting other tests.
	monkeypatch.setenv('SUPABASE_URL', 'https://test.supabase.co')
	monkeypatch.setenv('SUPABASE_SERVICE_KEY', 'test_key')
	monkeypatch.setenv('PLAID_CLIENT_ID', 'test_plaid_id')
	monkeypatch.setenv('PLAID_SANDBOX_SECRET', 'test_sandbox_secret')
	monkeypatch.setenv('PLAID_PRODUCTION_SECRET', 'test_prod_secret')
	monkeypatch.setenv('APP_ENVIRONMENT', 'test')

	# Now that we've set our mock environment, we call get_settings()
	# to get a new Settings instance based on these variables.
	settings = get_settings()

	# Assert that the settings object has the values we expect.
	assert settings.supabase_url == 'https://test.supabase.co', (
		'Supabase URL is not set correctly'
	)
	assert settings.app_environment == 'test', 'App environment is not set correctly'
	assert settings.plaid_client_id == 'test_plaid_id', (
		'Plaid client ID is not set correctly'
	)

	# It's good practice to clear the cache again after the test
	# to prevent any side effects on other tests that might run.
	get_settings.cache_clear()


def test_get_settings_caching():
	"""
	Tests if the @lru_cache on get_settings works correctly.
	"""
	get_settings.cache_clear()

	# Call the function twice.
	settings1 = get_settings()
	settings2 = get_settings()

	# We use the `is` operator to check if both variables point to the
	# exact same object in memory. If caching is working, they should.
	assert settings1 is settings2

	get_settings.cache_clear()
