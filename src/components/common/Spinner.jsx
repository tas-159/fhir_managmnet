// src/components/common/Spinner.jsx
export default function Spinner({ label = "Chargement..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2" />
      <p className="text-gray-500 text-sm">{label}</p>
    </div>
  );
}
