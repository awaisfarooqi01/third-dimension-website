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
    <section className="py-16 text-white" id="team">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-100">
          Meet Our Team
        </h1>

        {loading ? (
          <CardsSkeleton />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {teamMembers
              .slice(0, isHomePage ? 4 : teamMembers.length)
              .map((member) => (
                <div
                  key={member.id}
                  className="transform hover:scale-105 transition-all duration-300 ease-in-out rounded-lg shadow-xl overflow-hidden card-ui"
                >
                  <div className="relative h-40 w-40 mt-4 mx-auto rounded-full overflow-hidden border-4 border-gray-900 shadow-md">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="rounded-full object-cover w-full h-full"
                    />
                  </div>
                  <div className=" bg-transparent p-6 rounded-b-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-200 mb-2">
                      {member.name}
                    </h2>
                    <p className="text-sm text-gray-400 mb-4">{member.role}</p>
                    <p className="text-sm text-gray-300">{member.description}</p>
                  </div>
                </div>
              ))}

            {isHomePage && (
              <div className="flex justify-center items-center cursor-pointer transition duration-300 ease-in-out card-ui">
                <Link
                  to="/team"
                  className="flex flex-col items-center justify-center text-center"
                >
                  <FaArrowRight className="h-12 w-12 mb-4 text-teal-500" />
                  <span className="text-xl font-semibold text-gray-200">
                    View more
                  </span>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Team;
