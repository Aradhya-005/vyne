import { useState } from "react";
import { Link } from "react-router-dom";

interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon: string;
}

export default function Dashboard() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [icon, setIcon] = useState("");
  const [bio, setBio] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) return;
    const newLink: LinkItem = {
      id: Date.now().toString(),
      title,
      url,
      icon,
    };
    setLinks([...links, newLink]);
    setTitle("");
    setUrl("");
    setIcon("");
    setIsAdding(false);
    // TODO: save to backend
  };

  const handleRemoveLink = (id: string) => {
    setLinks(links.filter((l) => l.id !== id));
    // TODO: sync with backend
  };

  const handleSave = () => {
    // TODO: POST to backend
    alert("Saved! (connect to backend)");
  };

  return (
    <div className="min-h-screen bg-[#6B3FA0]">

      {/* Navbar */}
      {/* <nav className="sticky top-0 z-50 bg-[#6B3FA0] border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-black text-[#6B3FA0]">Vyne</Link>
        <div className="flex items-center gap-3">
          <a href="#" className="text-xs text-gray-400 hover:text-[#6B3FA0] font-semibold transition">
            vyne.com/username
          </a>
          <button
            onClick={handleSave}
            className="bg-[#6B3FA0] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#522d80] transition"
          >
            Save changes
          </button>
        </div>
      </nav> */}

      <div className="max-w-2xl mx-auto px-4 py-10">

        {/* Profile section */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-5">
          <h2 className="text-base font-black text-gray-900 mb-4">Your profile</h2>
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 rounded-full bg-[#6B3FA0] flex items-center justify-center text-[#C5F135] text-2xl font-black">
              A
            </div>
            <div>
              <div className="text-sm font-black text-gray-900">@</div>
              <button className="text-xs text-[#6B3FA0] font-semibold hover:underline mt-0.5">Change photo</button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell the world who you are..."
              rows={2}
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm text-gray-900 outline-none focus:border-[#6B3FA0] transition bg-gray-50 placeholder:text-gray-300 resize-none"
            />
          </div>
        </div>

        {/* Links section */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base font-black text-gray-900">Your links</h2>
            <button
              onClick={() => setIsAdding(true)}
              className="bg-[#C5F135] text-gray-900 text-xs font-black px-4 py-2 rounded-full hover:bg-[#b0dc20] transition"
            >
              + Add link
            </button>
          </div>

          {/* Add link form */}
          {isAdding && (
            <form onSubmit={handleAddLink} className="mb-5 p-4 bg-purple-50 rounded-2xl border border-purple-100">
              <div className="space-y-3">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Link title (e.g. GitHub)"
                  className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm outline-none focus:border-[#6B3FA0] transition bg-white placeholder:text-gray-300"
                />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm outline-none focus:border-[#6B3FA0] transition bg-white placeholder:text-gray-300"
                />
                <input
                  type="text"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  placeholder="Icon (emoji or leave blank)"
                  className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl text-sm outline-none focus:border-[#6B3FA0] transition bg-white placeholder:text-gray-300"
                />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-[#6B3FA0] text-white font-black py-3 rounded-xl text-sm hover:bg-[#522d80] transition">
                    Add link
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="flex-1 bg-white text-gray-400 font-bold py-3 rounded-xl text-sm border-2 border-gray-100 hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Links list */}
          {links.length === 0 && !isAdding ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">🔗</div>
              <p className="text-sm font-bold text-gray-400 mb-1">No links yet</p>
              <p className="text-xs text-gray-300">Add your first link to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {links.map((link, index) => (
                <div
                  key={link.id}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100"
                >
                  <div className="w-6 text-center text-xs text-gray-300 font-bold">{index + 1}</div>
                  <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-lg">
                    {link.icon || "🔗"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-gray-900 truncate">{link.title}</div>
                    <div className="text-xs text-gray-400 truncate">{link.url}</div>
                  </div>
                  <button
                    onClick={() => handleRemoveLink(link.id)}
                    className="text-gray-300 hover:text-red-400 transition text-xs font-bold px-2 py-1"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Preview link */}
        <div className="mt-5 text-center">
          <Link
            to="/username"
            className="text-sm text-[#6B3FA0] font-bold hover:underline"
          >
            Preview your public page →
          </Link>
        </div>
      </div>
    </div>
  );
}