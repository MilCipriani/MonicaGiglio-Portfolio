import Timeline from "../components/Timeline";

export default function HistoryPage() {
 return (
    <>
      <h1>
         History page here
      </h1>
      <Timeline text="1" />
      <div className="w-full h-16 bg-gray-800">Milestone</div>
      <Timeline text="1" />
    </>
 );
}