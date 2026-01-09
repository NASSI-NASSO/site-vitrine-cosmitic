export default function ProductCard({ title, image }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition">
      <img src={image} alt={title} className="h-48 w-full object-cover rounded-t-lg" />
      <div className="p-4 text-center">
        <h3 className="font-semibold">{title}</h3>
      </div>
    </div>
  );
}
