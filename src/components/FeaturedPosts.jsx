import { AlarmClock, ChartArea, ChevronRight } from "lucide-react";
import post1 from "../assets/posts/post1.jpg";
import post2 from "../assets/posts/post2.jpg";
import post3 from "../assets/posts/post3.jpg";

const posts = [
  { id: 1, image: post1, tags: ["Google", "Trending", "New"], title: "Loudest à la Madison #1 (L'integral)", text: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.", date: "22 April 2021", comments: "10 comments" },
  { id: 2, image: post2, tags: ["Google", "Trending", "New"], title: "Loudest à la Madison #1 (L'integral)", text: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.", date: "22 April 2021", comments: "10 comments" },
  { id: 3, image: post3, tags: ["Google", "Trending", "New"], title: "Loudest à la Madison #1 (L'integral)", text: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.", date: "22 April 2021", comments: "10 comments" },
];

function PostCard({ post }) {
  return (
    <div className="flex flex-col w-full md:flex-1 md:max-w-[328px] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
      <div className="relative">
        <img src={post.image} alt={post.title} className="w-full h-[300px] object-cover" />
        <span className="absolute top-5 left-5 bg-[#E74040] text-white rounded-[3px] px-[10px] py-[3px] font-montserrat font-bold text-sm leading-5 tracking-[0.2px]">
          NEW
        </span>
      </div>

      <div className="flex flex-col gap-[15px] pt-[25px] px-[25px] pb-[35px]">
        <div className="flex gap-[15px] font-montserrat text-xs leading-4 tracking-[0.2px]">
          {post.tags.map((tag, i) => (
            <span key={tag} className={i === 0 ? "text-[#8EC2F2]" : "text-[#737373]"}>{tag}</span>
          ))}
        </div>

        <h4 className="font-montserrat font-normal text-xl leading-[30px] tracking-[0.2px] text-[#252B42]">{post.title}</h4>
        <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">{post.text}</p>

        <div className="flex items-center justify-between font-montserrat text-xs leading-4 tracking-[0.2px] text-[#737373]">
          <div className="flex items-center gap-[5px]">
            <AlarmClock size={16} className="text-[#23A6F0]" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-[5px]">
            <ChartArea size={16} className="text-[#23856D]" />
            <span>{post.comments}</span>
          </div>
        </div>

        <a href="#" className="flex items-center gap-[10px] font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">
          Learn More
          <ChevronRight size={16} className="text-[#23A6F0]" />
        </a>
      </div>
    </div>
  );
}

function FeaturedPosts() {
  return (
    <section className="flex flex-col items-center gap-20 px-4 md:px-8 py-20 md:py-[112px] bg-white">
      <div className="flex flex-col items-center gap-[10px] text-center max-w-[692px]">
        <h5 className="font-montserrat font-bold text-sm leading-6 tracking-[0.2px] text-[#23A6F0]">Practice Advice</h5>
        <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42]">Featured Posts</h2>
        <p className="font-montserrat text-sm leading-5 tracking-[0.2px] text-[#737373]">
          Problems trying to resolve the conflict between <br className="hidden md:block" />
          the two major realms of Classical physics: Newtonian mechanics
        </p>
      </div>

      <div className="w-full max-w-[1045px] flex flex-col md:flex-row md:justify-center gap-[30px]">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedPosts;