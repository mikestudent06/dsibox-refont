import React, { useState } from "react";
import { Dsibox16 } from "./Dsibox16";
import { Dsibox162 } from "./Dsibox162";
import { Dsibox17 } from "./Dsibox17";
import { Dsibox8 } from "./Dsibox8";
import { Dsibox23 } from "./Dsibox23";
import { Button } from "@/components/ui/button";
import { Dsibox17B } from "./Dsibox17B";

export const App = () => {
  const [active, setActive] = useState("Dsibox23");

  const renderComponent = () => {
    switch (active) {
      case "Dsibox16":
        return <Dsibox16 />;
      case "Dsibox162":
        return <Dsibox162 />;
      case "Dsibox17":
        return <Dsibox17 />;
      case "Dsibox17B":
        return <Dsibox17B />;
      case "Dsibox8":
        return <Dsibox8 />;
      case "Dsibox23":
      default:
        return <Dsibox23 />;
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Menu */}
      <div className="w-56 bg-gray-100 p-4 space-y-2 shadow-md">
        <h2 className="text-lg font-semibold mb-4">Navigation</h2>
        <Button
          variant={active === "Dsibox23" ? "default" : "outline"}
          className="w-full justify-start"
          onClick={() => setActive("Dsibox23")}
        >
          Dsibox23
        </Button>
        <Button
          variant={active === "Dsibox16" ? "default" : "outline"}
          className="w-full justify-start"
          onClick={() => setActive("Dsibox16")}
        >
          Dsibox16
        </Button>
        <Button
          variant={active === "Dsibox162" ? "default" : "outline"}
          className="w-full justify-start"
          onClick={() => setActive("Dsibox162")}
        >
          Dsibox162
        </Button>
        <Button
          variant={active === "Dsibox17" ? "default" : "outline"}
          className="w-full justify-start"
          onClick={() => setActive("Dsibox17")}
        >
          Dsibox17
        </Button>
        <Button
          variant={active === "Dsibox17B" ? "default" : "outline"}
          className="w-full justify-start"
          onClick={() => setActive("Dsibox17B")}
        >
          Dsibox17B
        </Button>
        <Button
          variant={active === "Dsibox8" ? "default" : "outline"}
          className="w-full justify-start"
          onClick={() => setActive("Dsibox8")}
        >
          Dsibox8
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-2">{renderComponent()}</div>
    </div>
  );
};
