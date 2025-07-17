import { getPayout } from "../../_actions/payouts";
import { capitalizeFirst, formatCurrency } from "@/lib/utils";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function PayoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const payout = await getPayout(id);

  if (!payout) {
    notFound();
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "failed":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-100 border-green-200";
      case "pending":
        return "bg-yellow-100 border-yellow-200";
      case "failed":
        return "bg-red-100 border-red-200";
      default:
        return "bg-gray-100 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background max-w-4xl mx-auto">
      {/* Back Button */}
      <div className="absolute md:left-45 left-5">
        <Link href="/payout">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full shadow-sm hover:bg-[#D2042D] hover:text-white cursor-pointer"
          >
            <ArrowLeft size={20} />
          </Button>
        </Link>
      </div>

      {/* Header Section */}
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl font-bold text-primary mb-4">
          {formatCurrency(payout.amount)}
        </h1>
        <div
          className={`inline-flex items-center ${getStatusBgColor(
            payout.status
          )} rounded-full px-4 py-2 border`}
        >
          <div
            className={`w-2 h-2 rounded-full mr-2 ${
              payout.status.toLowerCase() === "completed"
                ? "bg-green-500"
                : payout.status.toLowerCase() === "pending"
                ? "bg-yellow-500"
                : payout.status.toLowerCase() === "failed"
                ? "bg-red-500"
                : "bg-gray-500"
            }`}
          />
          <span
            className={`${getStatusColor(payout.status)} font-semibold text-sm`}
          >
            {capitalizeFirst(payout.status)}
          </span>
        </div>
      </div>

      {/* Payout Details Card */}
      <Card className="shadow-lg mb-5">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            Payout Details
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Payout ID */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Payout ID
            </label>
            <div className="text-lg font-mono px-3 py-2 rounded-lg">
              #{payout.id}
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Amount
            </label>
            <div className="text-lg font-semibold text-foreground">
              {formatCurrency(payout.amount)}
            </div>
          </div>

          {/* Payout Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Payout Date
            </label>
            <div className="text-lg text-foreground flex items-center gap-2">
              <svg
                className="w-4 h-4 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {formatDate(payout.payout_date)}
            </div>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              Status
            </label>
            <div className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  payout.status.toLowerCase() === "completed"
                    ? "bg-green-500"
                    : payout.status.toLowerCase() === "pending"
                    ? "bg-yellow-500"
                    : payout.status.toLowerCase() === "failed"
                    ? "bg-red-500"
                    : "bg-gray-500"
                }`}
              />
              <span
                className={`font-semibold ${getStatusColor(payout.status)}`}
              >
                {capitalizeFirst(payout.status)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* How Payouts Work Card */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-bold flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            How Payouts Work
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            {[
              "Earn cashback by making purchases at partner locations",
              "Cashback accumulates in your wallet over time",
              "Request a payout when you reach the minimum threshold",
              "Funds are transferred to your linked bank account",
            ].map((step, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg"
              >
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-foreground leading-relaxed pt-1">{step}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
