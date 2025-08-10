export const Database = {
  Books: {
    async findAll({ category, limit }) {
      const allBooks = [
        {
          id: 1,
          title: "Physics First Paper",
          category: "featured",
          price: "400",
          image: "images/পদার্থবিজ্ঞান-১ম-পত্র.webp",
        },
        {
          id: 2,
          title: "Physics Second Paper",
          category: "featured",
          price: "300",
          image: "images/Physics-2nd.webp",
        },
        {
          id: 3,
          title: "Chemistry First Paper",
          category: "featured",
          price: "350",
          image: "images/Chemistry_1st_Paper.jpg",
        },
        {
          id: 4,
          title: "Chemistry Second Paper",
          category: "featured",
          price: "450",
          image: "images/chemistry-2nd.jpeg",
        },
        {
          id: 5,
          title: "Math First Paper",
          category: "featured",
          price: "420",
          image: "images/math-1st.png",
        },
        {
          id: 6,
          title: "Math Second Paper",
          category: "featured",
          price: "430",
          image: "images/midHigher-Mathematics-2nd-Paper.webp",
        },
        {
          id: 7,
          title: "English First Paper",
          category: "featured",
          price: "440",
          image: "images/eng-1st-paper.webp",
        },
        {
          id: 8,
          title: "English Second Paper",
          category: "featured",
          price: "300",
          image: "images/English_Paper_II.jpg",
        },
      ];
      return allBooks.filter((v) => v.category === category).slice(0, limit);
    },
  },
};

export default Database;
