export type FluzMerchant = {
	merchantId: string;
	name: string;
	slug: string;
};

export type FluzGiftcardOffer = {
	offerId: string;
	type: string;
	denominationsType: string;
	offerRates: FluzOfferRates[];
	stockInfo: FluzStockInfo[];
};

type FluzOfferRates = {
	denominations: string[];
	allowedPaymentMethods: string[];
};

type FluzStockInfo = {
	__typename: string;
	description: string;
	maxDenomination: string;
	minDenomination: string;
};
