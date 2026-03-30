import EventForm from "@/components/EventForm";

export default function NewEventPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Tambah Event</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"><EventForm /></div>
    </div>
  );
}
