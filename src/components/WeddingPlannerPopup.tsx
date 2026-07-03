import { useState } from "react";

type Props = {
    onClose: () => void;
    onApply: (filters: {
        city: string;
        category: string;
        budget: string;
    }) => void;
};

const WeddingPlannerPopup = ({ onClose, onApply }: Props) => {

    const [city, setCity] = useState("");
    const [category, setCategory] = useState("");
    const [budget, setBudget] = useState("");

    const applyFilters = () => {
        onApply({ city, category, budget });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-xl p-8 w-[500px]">

                <h2 className="text-2xl font-bold mb-6 text-center">
                    Plan Your Wedding 🎉
                </h2>

                {/* City */}

                <div className="mb-4">

                    <label className="block font-semibold mb-1">
                        Select City
                    </label>

                    <select
                        className="w-full border p-2 rounded"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    >
                        <option value="">Select city</option>
                        <option>Mumbai</option>
                        <option>Hyderabad</option>
                        <option>Delhi</option>
                        <option>Goa</option>
                    </select>

                </div>

                {/* Category */}

                <div className="mb-4">

                    <label className="block font-semibold mb-1">
                        Wedding Service
                    </label>

                    <select
                        className="w-full border p-2 rounded"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">Select category</option>
                        <option>Photography</option>
                        <option>Decoration</option>
                        <option>Catering</option>
                        <option>Venue</option>
                    </select>

                </div>

                {/* Budget */}

                <div className="mb-6">

                    <label className="block font-semibold mb-1">
                        Budget
                    </label>

                    <select
                        className="w-full border p-2 rounded"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                    >
                        <option value="">Select budget</option>
                        <option>0-50000</option>
                        <option>50000-100000</option>
                        <option>100000+</option>
                    </select>

                </div>

                {/* Buttons */}

                <div className="flex justify-between">

                    <button
                        className="px-4 py-2 bg-gray-300 rounded"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="px-4 py-2 bg-pink-600 text-white rounded"
                        onClick={applyFilters}
                    >
                        Show Vendors
                    </button>

                </div>

            </div>

        </div>
    );
};

export default WeddingPlannerPopup;