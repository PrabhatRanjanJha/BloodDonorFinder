import DonorCard from "./DonorCard";

function DonorList({ donors, onRequestHelp }) {
  return (
    <section className="donor-container">
      {donors.map((donor) => (
        <DonorCard key={donor.id} donor={donor} onRequestHelp={onRequestHelp} />
      ))}
    </section>
  );
}

export default DonorList;