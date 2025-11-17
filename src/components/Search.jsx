import React from "react";

const Search = ({ SearchTerm, setSearchTerm }) => {
  // SearchTerm ='sumant saini'
  return (
    <div className="text-3xl">
      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-1 py-1 mt-5 mx-52  rounded-xl">
        <img className="w-7" src="search.png" alt="search icon" />

        <input
          type="text"
          placeholder="Search through thousands of movies"
          value={SearchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className=" bg-transparent outline-none text-white placeholder-gray-300 w-full"
        />
      </div>
    </div>
  );
};

export default Search;

// const person = {
//     name: "sumant",
//     age: 33,
//     location: "sherkot"
// }
// const {name, age, location} = person
// console.log(name) // sumant
