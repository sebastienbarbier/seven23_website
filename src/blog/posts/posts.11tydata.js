export default {
  layout: "layouts/post.njk",
  tags: ["posts"],
  ogType: "article",
  permalink: (data) => `/blog/${data.page.fileSlug}/`,
  eleventyComputed: {
    metaTitle: (data) => {
      const title = data.title || "Blog";
      return /seven23/i.test(title) ? title : `${title} | Seven23`;
    },
  },
};
