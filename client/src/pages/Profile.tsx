import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Logo from "../assets/logo.svg";

interface ProfileData {
  username: string;
  bio: string;
  avatar: string;
  links: {
    id: string;
    title: string;
    url: string;
    icon: string;
    order?: number;
  }[];
}

export default function Profile() {
  const { username } = useParams();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const API_URL = import.meta.env.REACT_BACKEND_URL;


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/api/user/${username}`);
        const data = await res.json();

        if (res.ok) {
          setProfile(data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    if (username) {
      fetchProfile();
    }
  }, [username]);

  if (!profile) {
    return <div className="text-white p-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#6B3FA0]">
      {/* header */}
      <div className="flex justify-between items-center px-6 py-4">
        <img src={Logo} alt="text VYNE" className="w-20 h-20" />
        <Link
          to="/signup"
          className="bg-[#C5F135] text-gray-900 text-xs font-black px-4 py-2 rounded-full hover:bg-[#b0dc20] transition"
        >
          Create your own →
        </Link>
      </div>

      <div className="max-w-sm mx-auto px-4 pb-16 pt-10">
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
        
         {/* links */}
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
              <span className="text-center">{link.title}</span>
            </a>
          ))}
        </div>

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
