"use client";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown, ChevronUp, Landmark } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import BankAccountCard from "./BankAccountCard";
import ModifyBankButton from "./ModifyBankButton";
import UnlinkButton from "./UnlinkButton";
import { PlaidAccount, PlaidItem } from "@/types/Plaid";
import Color from "color";

export default function BankCollapse({ item }: { item: PlaidItem }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div
        className="flex items-center justify-between gap-4 border-2 rounded-lg px-4 mb-2"
        style={{
          borderColor: item.institution_color,
          backgroundColor: Color(item.institution_color).lighten(0.95).hex(),
        }}
      >
        <div className="flex flex-row items-center gap-1">
          {item.institution_logo ? (
            <Image
              src={`data:image/png;base64,${item.institution_logo}`}
              alt={item.institution_name}
              width={20}
              height={20}
            />
          ) : (
            <Landmark className="size-4" />
          )}
          <h4 className={`text-sm font-semibold ${item.institution_color}`}>
            {item.institution_name}
          </h4>
        </div>
        <div className="flex flex-row items-center gap-2">
          <ModifyBankButton institution_id={item.institution_id} />
          <UnlinkButton institution_id={item.institution_id} />
          <CollapsibleTrigger asChild>
            <Button
              variant="link"
              size="icon"
              className="size-8 cursor-pointer"
            >
              {isOpen ? (
                <ChevronUp className="size-4" color="black" />
              ) : (
                <ChevronDown className="size-4" color="black" />
              )}
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
      </div>
      <CollapsibleContent className="flex flex-col gap-2">
        {item.accounts.map((account: PlaidAccount) => (
          <BankAccountCard
            key={account.account_id}
            account={account}
            color={item.institution_color}
          />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}
