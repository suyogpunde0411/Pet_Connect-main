import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  IndianRupee,
  Info,
  Heart,
  Share2,
} from "lucide-react";
import { UserData } from "../Context/UserContext";

const ViewPet = () => {
  const { petId } = useParams();
  const [petDetails, setPetDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  

  useEffect(() => {
    setLoading(true);
    fetch(`/api/user/pet-info?id=${petId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch pet details");
        }
        return response.json();
      })
      .then((data) => {
        if (data.success) {
          setPetDetails(data.petDetails);
        } else {
          throw new Error(data.message || "Failed to load pet details");
        }
      })
      .catch((error) => {
        console.error("Error fetching pet details:", error);
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [petId]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">Loading pet details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto mt-12 px-4">
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg shadow-sm">
          <div className="flex items-center">
            <Info className="h-5 w-5 mr-2" />
            <p className="font-medium">Error: {error}</p>
          </div>
          <p className="mt-2 text-sm">
            Please try again or contact support if the problem persists.
          </p>
        </div>
      </div>
    );
  }

  if (!petDetails) {
    return (
      <div className="max-w-3xl mx-auto mt-12 px-4 text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-600 font-medium">No pet details found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Left side - Image positioned in the middle */}
          <div className="md:w-2/5 relative flex items-center justify-center bg-gray-100">
            <div className="absolute top-4 left-4 z-10 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {petDetails.breed}
            </div>
            <div className="absolute top-4 right-4 z-10 flex space-x-2">
              <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50">
                <Heart className="w-5 h-5 text-red-500" />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  const shareUrl =
                    window.location.origin + `/pet/${petDetails._id}`;

                  if (navigator.share) {
                    navigator
                      .share({
                        title: petDetails.type || "Check out this pet!",
                        text: `Check out this ${petDetails.breed} available for adoption!`,
                        url: shareUrl,
                      })
                      .then(() => console.log("Shared successfully"))
                      .catch((error) => console.error("Error sharing:", error));
                  } else {
                    navigator.clipboard
                      .writeText(shareUrl)
                      .then(() => alert("Pet link copied to clipboard!"))
                      .catch((err) => console.error("Clipboard error:", err));
                  }
                }}
              >
                <Share2 size={20} className="text-gray-800" />
              </button>
            </div>
            <div className="h-full flex items-center">
              <img
                src={petDetails.image.url}
                alt={petDetails.breed}
                className="w-full h-80 md:h-96 object-contain"
              />
            </div>
          </div>

          {/* Right side - Pet Info */}
          <div className="md:w-3/5 p-8">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {petDetails.type}
                </h1>
                <p className="text-gray-500 italic">{petDetails.breed}</p>
              </div>
              <span className="bg-green-100 text-green-800 text-lg font-medium px-4 py-2 rounded-lg flex items-center">
                <IndianRupee className="w-5 h-5 mr-1" />
                {petDetails.price.toLocaleString()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-3 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500">Age</p>
                  <p className="font-medium">{petDetails.age} years</p>
                </div>
              </div>

              {/* You can add more pet attributes here in similar styled boxes */}
              <div className="bg-purple-50 rounded-lg p-3 flex items-center">
                <div className="w-5 h-5 mr-2 text-purple-500 flex items-center justify-center">
                  <span className="font-bold">♂♀</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Gender</p>
                  <p className="font-medium">
                    {petDetails.gender || "Not specified"}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h3 className="font-medium text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">
                {petDetails.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPet;
