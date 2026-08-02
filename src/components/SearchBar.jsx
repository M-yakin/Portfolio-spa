export default function SearchBar({ searchTerm, onSearch }) {
    return (
        <div className="mb-6">
            <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => onSearch(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    );
}