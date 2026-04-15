import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/logo.svg";
interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon: string;
  order: number;
}

export default function Dashboard() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [icon, setIcon] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const API_URL = import.meta.env.REACT_BACKEND_URL;

  const user = JSON.parse(localStorage.getItem("user") ?? "{}");
  
  //get user data
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") ?? "{}");

    const fetchData = async () => {
      const res = await fetch(
        `${API_URL}/api/user/${user.username}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await res.json();

      if (res.ok) {
        setLinks(data.links ?? []);
        setBio(data.bio ?? "");
        setAvatar(data.avatar ?? "");
      }
    };

    fetchData();
  }, []);
  

  //add link
  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) return;

    const newLink: LinkItem = {
      id: Date.now().toString(),
      title,
      url,
      icon,
      order: links.length,
    };

    setLinks([...links, newLink]);
    setTitle("");
    setUrl("");
    setIcon("");
    setIsAdding(false);
  };

  //TODO :- add handle remove 


  // save the profile data
  const handleSave = async () => {
    const token = localStorage.getItem("token");

    const linksToSave = links.map(({ title, url, icon, order }) => ({
      title,
      url,
      icon,
      order,
    }));

    const res = await fetch(`${API_URL}/api/user/profile`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ links: linksToSave, bio, avatar }),
    });

    if (res.ok) {
      alert("Saved successfully!");
    } else {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#6B3FA0]">
      <nav className="sticky top-0 z-50 bg-[#6B3FA0] border-b border-white/5 px-6 py-3 flex justify-between items-center">
        <Link to="/">
          <img src={Logo} alt="Vyne" className="w-16 h-16" />
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className="bg-[#C5F135] text-gray-900 text-sm font-black px-5 py-2.5 rounded-full hover:bg-[#b0dc20] transition"
          >
            Save changes
          </button>
        </div>
      </nav>
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Profile section */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-5">
          <h2 className="text-base font-black text-gray-900 mb-4">
            Your profile
          </h2>
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 rounded-full bg-[#6B3FA0] flex items-center justify-center text-[#C5F135] text-2xl font-black">
                {user?.username?.charAt(0).toUpperCase()}

            </div>
            <div>
              <div className="text-sm font-black text-gray-900">
                @{user.username}
              </div>
              <button className="text-xs text-[#6B3FA0] font-semibold hover:underline mt-0.5">
                Change photo
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Bio
            </label>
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
            <div className="flex gap-2">
              <button
                onClick={() => setIsAdding(true)}
                className="bg-[#C5F135] text-gray-900 text-xs font-black px-4 py-2 rounded-full hover:bg-[#b0dc20] transition"
              >
                + Add link
              </button>
            </div>
          </div>

          {/* Add link form */}
          {isAdding && (
            <form
              onSubmit={handleAddLink}
              className="mb-5 p-4 bg-purple-50 rounded-2xl border border-purple-100"
            >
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
                  <button
                    type="submit"
                    className="flex-1 bg-[#6B3FA0] text-white font-black py-3 rounded-xl text-sm hover:bg-[#522d80] transition"
                  >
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
              <p className="text-sm font-bold text-gray-400 mb-1">
                No links yet
              </p>
              <p className="text-xs text-gray-300">
                Add your first link to get started
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {links.map((link, index) => (
                <div
                  key={link.id}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100"
                >
                  <div className="w-6 text-center text-xs text-gray-300 font-bold">
                    {index + 1}
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-lg">
                    {link.icon || "🔗"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-gray-900 truncate">
                      {link.title}
                    </div>
                    <div className="text-xs text-gray-400 truncate">
                      {link.url}
                    </div>
                  </div>
                  <button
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
            to={`/${user.username}`}
            className="text-sm text-[#C5F135] font-bold hover:underline"
          >
            Preview your public page →
          </Link>
        </div>
      </div>
    </div>
  );
}
