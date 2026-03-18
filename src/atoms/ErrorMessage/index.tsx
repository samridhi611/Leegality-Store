export default function ErrorMessage({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-700">
      <span>⚠️</span>
      <span>{message}</span>
    </div>
  );
}