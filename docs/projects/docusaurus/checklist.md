---
title: Checklist
sidebar_label: Checklist
sidebar_class_name: sidebar-icon sidebar-icon--check
tags:
  - docusaurus
  - project
  - checklist
  - security
description: "The Developer Akademie checklist for the Docusaurus blog project: required files, configuration, documentation, security notes and testing."
---

## Repository

### Required files

- [x] The repository contains a feature branch `setup-blog` with the changes needed to personalise the project and finish its configuration.
- [x] The repository contains several commits that were made to configure the project.
  - [x] The feature branch is to be merged into the repository's main branch through a pull request once the project has been approved.
- [x] A file named `README.md` exists and has been **extended** according to the criteria below.
- [x] The repository contains no other files unless they are explicitly named and described in the README.md.

### Configuration steps

This section briefly describes the changes needed to personalise and set up your learning journal project. These are the changes we check.

#### `docusaurus.config.ts`

- [x] The `title` of the config object has been changed and reflects that this is your learning journal/portfolio project.
- [x] The `tagline` has been changed so that it holds a subtitle that briefly describes the site's content, e.g.: "Maxime Musterperson - DevSecOps Enthusiast with a passion for details and efficiency"
- [x] The default value of `url` has been changed so that the placeholder matches **your GitHub username**.
- [x] Add a value for `GIT_REPOSITORY_URL` to the `example.env` file, so that the GitHub repository URL can be passed in as a value.
  - [x] Create a TypeScript variable that reads the value of the env variable or sets a default value. Use the existing code for the `blogEnabled` variable as a guide.
- [x] The `editUrl` should be changed so that it contains the value of `GIT_REPOSITORY_URL`.
- [x] Inside the `blog` object, the configuration should be changed so that its `editUrl` also takes its value from the environment variable with the repository URL.
- [x] In the `navbar` object of the `themeConfig` section of the configuration, the following properties should be changed:
  - [x] `title`: the title shown in the website's header
  - [x] (optional) `logo`: replace the image with your own logo if you have one. Adjust the alt text if needed.
  - [x] Within the navbar items: make sure that the `href` of the GitHub repository uses the correct URL.
  - [x] Change the `footer` as follows:
    - [x] Extend the Docs column and add a link to the projects page (`/docs/projects/overview`).
    - [x] Remove the Community column from the footer.
    - [x] `More` column:
      - [x] Replace the GitHub link with a link to your repository, as in the other places.
      - [x] Add a link to the template repository with the label "Template".
  - [x] `copyright`:
    - [x] Adapt the copyright message so that it is tailored to you.
    - [x] Extend the copyright message with this snippet: "extended from the developer-akademie-starter"

#### README.md

- [x] Change the Deployment section in the `README` so that it explains in 1–2 sentences that the website is deployed to GitHub Pages automatically by a prepared GitHub Actions workflow as soon as a commit is pushed to the main branch.
  - [x] You don't need to explain in detail how this works. For now, it is enough to make this change and replace the existing deployment documentation with the description above.
  - [x] Also make sure that other places that link to the Deployment section or refer to it in the text have been updated.
- [x] Remove the Contributing section from the `README`.

#### GitHub project settings

To deploy your project to GitHub Pages in the end, you also have to configure this in the settings of your GitHub repository.
Follow these steps:

- [x] Open the project's **Settings**.
- [x] Within the settings, go to **Pages**:
  - [x] Change the existing configuration under Build & Deploy so that the source is **GitHub Actions**.

#### `docs/projects/docusaurus-learning-journal.md`

- [ ] Create a Markdown file named `docusaurus-learning-journal.md` in the **docs/projects** folder.
  - [ ] If you want to add **more than one file** for this project, create a folder for the project and put all files in it.
  - The folder should then also be named `docusaurus-learning-journal`.
- [x] Fill this file with README-like content: describe how you configured the template project and which steps you had to follow.
  - [x] You can look at the existing template in `example-project.md` and use it as a guide.

## Documentation

The code and the project are to be documented in the repository in the form of a `README` file.
The documentation language for all projects (and their related material) is English.
The requirements for the project documentation are listed under 1.
Make sure that all changes needed for the project are made on a feature branch of their own (`setup-blog`) in your repository.

## Notes

### General notes

- [x] In addition to a pull request in your GitHub repository, you should record and provide a short video (5 min. max.) in which you briefly show your submission and present what you did. You don't have to mention every detail, but you should briefly cover and show all relevant steps.
- [x] If you have questions, feel free to get in touch through the ticket system.
  - [x] Please open a question ticket in the appropriate channel to ask questions.
  - [x] When you submit your project, there should be no open questions or uncertainties left. If you still have questions or uncertainties, we reserve the right to reject a submission straight away.
- [x] If you see a red cross in the automatic checks of your pull request, your project does not yet meet at least one of our requirements.
  - [x] If you get stuck there, please open a question ticket and someone from the mentor team will help you as soon as possible.

### Security notes

- [x] Don't store SSH keys in the workspace of your Git repository.
- [x] Don't store passwords, tokens or usernames in your code. Use environment variables for these instead.
- [x] Don't store IP addresses or other sensitive information in a Git repository.
- [x] **Never** upload your `.env` file to the repository.
  - [x] Make sure that you haven't accidentally stored secret information in the `example.env` file and added it to the repository.

### Testing

Before you submit your project, you should have made sure of and tested the following:

- [x] The application can be built locally and in the CI pipeline.
  - [x] In the project's `package.json` you will find a script that can help you trigger a build locally.

## Further reading

- [Docusaurus Blog: my project documentation](./docusaurus-blog.md)
- [Developer Akademie starter template](https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template)
- [GitHub Docs: Ignoring files](https://docs.github.com/en/get-started/git-basics/ignoring-files)
- [Docusaurus: Deployment](https://docusaurus.io/docs/deployment)
