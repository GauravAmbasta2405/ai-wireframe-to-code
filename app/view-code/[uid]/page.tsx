"use client";
import AppHeader from "@/components/ui/AppHeader";
import Constants from "@/data/constant";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import SelectionDetail from "../_components/SelectionDetail";
import CodeEditor from "../_components/CodeEditor";

export interface RECORD {
  id: number;
  description: string;
  code: any;
  imageUrl: string;
  model: string;
  createdBy: string;
  uid: string;
}

function ViewCode() {
  const { uid } = useParams();
  const [loading, setLoading] = useState(false);
  const [codeResp, setCodeResp] = useState("");
  const [record, setRecord] = useState<RECORD | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ---------- FETCH RECORD ---------- */
  useEffect(() => {
    if (uid) {
      GetRecordInfo();
    }
  }, [uid]);

  const GetRecordInfo = async (regen = false) => {
    setIsReady(false);
    setCodeResp("");
    setError(null);
    setLoading(true);

    try {
      const result = await axios.get("/api/wireframe-to-code?uid=" + uid);
      const resp = result?.data;

      setRecord(resp);

      if (resp?.code == null || regen) {
        await GenerateCode(resp);
      } else {
        setCodeResp(resp?.code);
        setLoading(false);
        setIsReady(true);
      }
    } catch (err: any) {
      console.error("Error fetching record:", err);
      setError("Failed to load wireframe data. Please refresh the page.");
      setLoading(false);
    }
  };

  /* ---------- GENERATE CODE ---------- */
  const GenerateCode = async (record: RECORD) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/ai-model", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: record.description + ":" + Constants.PROMPT,
          model: record.model,
          imageUrl: record.imageUrl,
        }),
      });

      const data = await res.json();

      console.log("AI RESPONSE =>", data);

      // Handle errors from API
      if (!res.ok || data?.error) {
        const errorMessage = data?.error || "Failed to generate code";
        setError(errorMessage);
        setLoading(false);
        setIsReady(false);
        return;
      }

      if (!data?.result) {
        setError("No code was generated. Please try again.");
        setLoading(false);
        setIsReady(false);
        return;
      }

      const cleanCode = data.result
        .replace("```jsx", "")
        .replace("```javascript", "")
        .replace("```", "");

      setCodeResp(cleanCode);
      setIsReady(true);
      setLoading(false);
    } catch (err: any) {
      console.error("Error generating code:", err);
      setError("Network error. Please check your connection and try again.");
      setLoading(false);
      setIsReady(false);
    }
  };

  /* ---------- UPDATE DB ---------- */
  useEffect(() => {
    if (codeResp && record?.uid && isReady && record?.code == null) {
      UpdateCodeToDb();
    }
  }, [codeResp, record, isReady]);

  const UpdateCodeToDb = async () => {
    if (!record?.uid || !codeResp) return;

    try {
      await axios.put("/api/wireframe-to-code", {
        uid: record.uid,
        codeResp: codeResp,
      });
    } catch (err) {
      console.error("Error updating code to DB:", err);
    }
  };

  return (
    <div>
      <AppHeader hideSidebar={true} />

      <div className="grid grid-cols-1 md:grid-cols-5 p-5 gap-10">
        {/* LEFT */}
        <div>
          <SelectionDetail
            record={record}
            regenrateCode={() => GetRecordInfo(true)}
            isReady={isReady}
            loading={loading}
          />
        </div>

        {/* RIGHT */}
        <div className="col-span-4">
          {loading ? (
            <div>
              <h2
                className="font-bold text-2xl text-center p-20 flex items-center justify-center
                bg-slate-100 h-[80vh] rounded-xl"
              >
                <Loader2 className="animate-spin mr-2" />
                Analyzing the Wireframe...
              </h2>
            </div>
          ) : error ? (
            <div className="p-10 bg-red-50 border border-red-200 rounded-xl">
              <h3 className="font-bold text-xl text-red-700 mb-3">
                Error Generating Code
              </h3>
              <p className="text-red-600 mb-4">{error}</p>
              <button
                onClick={() => GetRecordInfo(true)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Try Again
              </button>
            </div>
          ) : (
            <CodeEditor codeResp={codeResp} isReady={isReady} />
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewCode;
