import { FaArrowRight } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import CardsSkeleton from "./CardsSkeleton";
import { TeamMember } from "../types/teamTypes";
import { getTeamMembers } from "../services/getTeamMembers";

const Team = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [loading, setLoading] = useState(true);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    const getAllTeamMembers = async () => {
      const members = await getTeamMembers();
      setLoading(false);
      setTeamMembers(members);
    };
    getAllTeamMembers();
  }, []);

  return (
    <section className="py-12" id="team">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-500">Our Team</h1>
      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers
            .slice(0, isHomePage ? 4 : teamMembers.length)
            .map((member) => (
              <div
                key={member.id}
                className="hover:shadow-custom-inset shadow-custom-outset cursor-default rounded-lg overflow-hidden"
              >
                <div className="relative h-40 w-40 mt-2 mx-auto rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="rounded-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-2 text-red-700">{member.name}</h2>
                  <p className="text-sm text-gray-600 mb-4">{member.role}</p>
                  <p className="text-sm text-gray-500">{member.description}</p>
                </div>
              </div>
            ))}
          {isHomePage && (
            <div className="hover:shadow-custom-inset shadow-custom-outset flex justify-center items-center cursor-pointer rounded-lg overflow-hidden p-6">
              <Link
                to="/team"
                className="flex flex-col items-center justify-center"
              >
                <FaArrowRight className="h-12 w-12 mb-4 text-red-700" />
                <span className="text-xl font-bold text-center">
                  View Full Team
                </span>
              </Link>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Team;
