import httpx


class GraphQLClient:
	def __init__(self, endpoint: str, headers: dict | None = None, timeout: int = 30):
		self.endpoint = endpoint
		self.default_headers = headers or {}
		self.client = httpx.AsyncClient(timeout=timeout)

	async def query(
		self, query: str, variables: dict | None = None, headers: dict | None = None
	):
		request_headers = headers if headers is not None else self.default_headers
		payload = {'query': query, 'variables': variables or {}}

		response = await self.client.post(
			self.endpoint, json=payload, headers=request_headers
		)
		response.raise_for_status()
		return response.json()
