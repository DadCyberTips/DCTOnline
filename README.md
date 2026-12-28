# DadCyberTips

The website at dadcybertips.com. GitHub Pages builds it with Jekyll each time you commit.

## Add a blog post

**With the form:** open `/new-post.html` on the site, fill it in, download the post, then upload it to the `_posts` folder.

**By hand:** add a file to `_posts` named `YYYY-MM-DD-your-title.md`:

    ---
    layout: post
    title: "Your title"
    category: Tips
    intro: "One or two sentences for the blog list."
    ---
    Write the post here.

The blog list, topics, search, sorting, reading time and home page update themselves. To edit or remove a post, edit or delete its file in `_posts`.

## Where things are

| To change | Edit |
|---|---|
| The menu | `_data/nav.yml` |
| Books and free guides | `_data/books.yml`, `_data/guides.yml` |
| Colors and layout | `css/site.css` |
| Quiz questions | `js/quiz.js` |
| Phishing game | `js/phish.js` |
| Dad jokes | `JOKES` in `js/site.js` |
| Where forms send | `FORMS_URL` in `js/site.js` |
