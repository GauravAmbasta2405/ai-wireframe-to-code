import React from "react";
import {
  Sandpack,
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import Constants from "@/data/constant";
import { aquaBlue } from "@codesandbox/sandpack-themes";

function CodeEditor({ codeResp, isReady }: any) {
  // SAFETY CHECK
  if (!codeResp || typeof codeResp !== "string") {
    return (
      <div className="p-10 bg-yellow-50 border border-yellow-200 rounded-xl">
        <h3 className="font-bold text-xl text-yellow-700 mb-2">
          ⚠️ No Code Available
        </h3>
        <p className="text-yellow-600">
          The code couldn't be generated. Please click "Regenerate Code" to try
          again.
        </p>
      </div>
    );
  }

  return (
    <div>
      {isReady ? (
        <Sandpack
          template="react"
          theme={aquaBlue}
          options={{
            externalResources: ["https://cdn.tailwindcss.com"],
            showNavigator: true,
            showTabs: true,
            editorHeight: 600,
          }}
          customSetup={{
            dependencies: {
              ...Constants.DEPENDANCY,
            },
          }}
          files={{
            "/App.js": codeResp,
          }}
        />
      ) : (
        <SandpackProvider
          template="react"
          theme={aquaBlue}
          files={{
            "/App.js": {
              code: codeResp,
              active: true,
            },
          }}
          customSetup={{
            dependencies: {
              ...Constants.DEPENDANCY,
            },
          }}
          options={{
            externalResources: ["https://cdn.tailwindcss.com"],
          }}
        >
          <SandpackLayout>
            <SandpackCodeEditor showTabs={true} style={{ height: "70vh" }} />
          </SandpackLayout>
        </SandpackProvider>
      )}
    </div>
  );
}

export default CodeEditor;
