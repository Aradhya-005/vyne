import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Profile() {
  const { username } = useParams();

  // TODO: fetch user data from backend using username
  // const [profile, setProfile] = useState(null)
  // useEffect(() => { fetch(`/api/${username}`).then(...) }, [username])

  const profile = {
    username: username || "username",
    bio: "Frontend developer & creator",
    avatar: "",
    links: [
      { id: "1", title: "Portfolio", url: "#", icon: "🐻" },
      { id: "2", title: "GitHub", url: "#", icon: "🌸" },
      { id: "3", title: "LinkedIn", url: "#", icon: "🐬" },
      { id: "4", title: "Twitter / X", url: "", icon: "🐦" },
    ],
  };

  return (
    <div className="min-h-screen bg-[#6B3FA0]">
      {/* <div className="flex justify-between items-center px-6 py-4">
        <img src={Logo} alt="text VYNE" className="w-20 h-20" />

        <Link
          to="/signup"
          className="bg-[#C5F135] text-gray-900 text-xs font-black px-4 py-2 rounded-full hover:bg-[#b0dc20] transition"
        >
          Create your own →
        </Link>
      </div> */}

      {/* Profile content */}
      <div className="max-w-sm mx-auto px-4 pb-16 pt-10">
        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-25 h-25 rounded-full bg-[#C5F135] flex items-center justify-center text-[#6B3FA0] text-3xl font-black mb-4 ring-4 ring-white/10">
            {profile.username[0].toUpperCase()}
          </div>
          <h1 className="text-white font-geist font-semibold text-xl tracking-tight mb-1">
            @{profile.username}
          </h1>
          <p className="text-white/50 text-sm text-center leading-relaxed">
            {profile.bio}
          </p>
        </div>

        {/* Links */}
        <div className="space-y-3 pt-15">
          {profile.links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="flex gap-1 justify-center items-center w-full bg-white text-gray-900 font-geist font-semibold tracking-normal text-sm py-4 px-5 rounded-xl hover:bg-[#C5F135] hover:text-gray-900 transition group"
            >
              <span className="text-sm">{link.icon}</span>
              <span className=" text-center">{link.title}</span>
             
            </a>
          ))}
        </div>

        {/* Footer watermark */}
        <div className="mt-10 text-center align-bottom">
          <Link
            to="/"
            className="text-white/20 text-xs font-bold hover:text-white/40 transition"
          >
            Made with VYNE ✦
          </Link>
        </div>
      </div>
    </div>
  );
}
