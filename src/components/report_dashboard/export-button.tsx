"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, FileText, Table } from "lucide-react";
import { toast } from "sonner";
// import { useToast } from "@/hooks/use-toast";

interface ExportButtonProps {
  // data: any[];
  data: Record<string, string>[];
  filename: string;
  disabled?: boolean;
}

export function ExportButton({
  data,
  filename,
  disabled = false,
}: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  // const { toast } = useToast();

  const exportToCSV = async () => {
    setIsExporting(true);
    try {
      if (!data || data.length === 0) {
        toast.warning("No data to export", {
          description: "There is no data available for the selected period.",
        });
        return;
      }

      const headers = Object.keys(data[0]);
      const csvContent = [
        headers.join(","),
        ...data.map((row) =>
          headers
            .map((header) => {
              const value = row[header];
              return typeof value === "string" && value.includes(",")
                ? `"${value}"`
                : value;
            })
            .join(",")
        ),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `${filename}.csv`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("Export successful", {
        description: `${filename}.csv has been downloaded.`,
      });
<<<<<<< HEAD
    } catch (error) {
      toast.error(
       "Export failed", {
=======
    } catch (_) {
      toast.error("Export failed", {
>>>>>>> 637803c447344b43dc43c94212d55cc60d416005
        description: "There was an error exporting the data.",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const exportToJSON = async () => {
    setIsExporting(true);
    try {
      if (!data || data.length === 0) {
        toast.warning("No data to export", {
          description: "There is no data available for the selected period.",
        });
        return;
      }

      const jsonContent = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonContent], {
        type: "application/json;charset=utf-8;",
      });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `${filename}.json`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("Export successful", {
        description: `${filename}.json has been downloaded.`,
      });
<<<<<<< HEAD
    } catch (error) {
=======
    } catch (_) {
>>>>>>> 637803c447344b43dc43c94212d55cc60d416005
      toast.error("Export failed", {
        description: "There was an error exporting the data.",
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={disabled || isExporting}>
          <Download className="mr-2 h-4 w-4" />
          {isExporting ? "Exporting..." : "Export"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={exportToCSV}>
          <Table className="mr-2 h-4 w-4" />
          Export as CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportToJSON}>
          <FileText className="mr-2 h-4 w-4" />
          Export as JSON
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
