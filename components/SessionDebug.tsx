"use client";

interface SessionDebugProps {
  data: unknown;
}

export default function SessionDebug({ data }: SessionDebugProps) {
  return (
    <div className="mt-4">
      <h2 className="text-sm text-gray-400 mb-2 uppercase tracking-widest">Session / User Data</h2>
      {data ? (
        <pre className="bg-gray-900 border border-gray-700 rounded p-4 text-green-400 font-mono text-sm overflow-auto whitespace-pre-wrap">
          {JSON.stringify(data, null, 2)}
        </pre>
      ) : (
        <p className="text-gray-500 font-mono text-sm">Not authenticated</p>
      )}
    </div>
  );
}
