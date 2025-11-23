from typing import Optional

from pydantic import BaseModel, Field


class PurchaseRequest(BaseModel):
	slug: str = Field(..., description='Merchant slug')
	amount: int = Field(..., gt=0, description='Purchase amount in USD (integer)')
	offerId: Optional[str] = Field(default=None, description='Optional specific offer')
	minRewardRate: Optional[float] = Field(
		default=2.0, description='Minimum acceptable reward rate'
	)
	idempotencyKey: Optional[str] = Field(
		default=None, description='Idempotency key for safe retries'
	)
	reveal: Optional[bool] = Field(
		default=False, description='If true, reveal code/pin after purchase'
	)
