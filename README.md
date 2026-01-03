# Personal Website

This is a React-based personal website project designed to showcase personal information, educational background, work experience, and project achievements.

## Tech Stack

- React
- Less (for styling)
- CRA (Create React App) - Project scaffolding
- Craco - For extending Create React App configurations
- Responsive design


## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include hashes.
Your app is ready to be deployed!

## Updating Personal Information

To update the personal information displayed on your website, you need to modify the corresponding data files in the `src/data/` directory:

### Modifying Personal Profile

Edit the `src/data/profileData.js` file to update your name, title, description, avatar, and social media links.

```javascript
// Example:
export default {
  name: "Your Name",
  title: "Your Position",
  description: "A brief description about yourself",
  avatar: require("../components/images/avatar.jpg"),
  socialLinks: [
    {
      name: "Github",
      url: "https://github.com/yourusername",
      icon: require("../components/icons/github.svg")
    },
    // Other social links
  ]
};
```

## Adding Images

You can add images to your website in two ways:

### 1. Using Local Images

1. **Add the image file to the project**: Place your image files in the appropriate directory:
   - For profile and general images: `src/components/images/`
   - For icons: `src/components/icons/`

2. **Use the `require()` function in your data files**:

```javascript
// Example in profileData.js:
avatar: require("../components/images/your-avatar.jpg"),

// Example in educationData.js:
image: require("../components/images/your-university-logo.jpg"),

// Example in social links:
icon: require("../components/icons/github.svg")
```

### 2. Using External Images (URLs)

You can also use direct URLs to external images:

```javascript
// Example:
avatar: "https://example.com/your-avatar.jpg",
image: "https://via.placeholder.com/300x200?text=Project",
icon: "https://example.com/your-icon.svg"
```

### Notes on Image Usage

- Ensure you have the rights to use any images you add to your website
- For performance, it's recommended to use appropriately sized images
- You can use placeholder services like https://via.placeholder.com/ for development purposes
- SVG files are recommended for icons due to their scalability

### Modifying Education History

Edit the `src/data/educationData.js` file to update your educational background information.

### Modifying Work Experience

Edit the `src/data/expData.js` file to update your work experience information.

### Modifying Project Experience

Edit the `src/data/projData.js` file to update your project experience information.

## Updating Website Icons

To update the website icons, you need to:

1. Prepare your new icon files (recommended to use the same file formats and dimensions):
   - `favicon.ico` - Website icon
   - `logo192.png` - 192x192 pixel icon (for PWA)
   - `logo512.png` - 512x512 pixel icon (for PWA)

2. Replace these files in the `public/` directory

3. Ensure the icon configurations in the `public/manifest.json` file match your new icon files

4. Clear your browser cache to see the changes

## Deployment

After building the production version, you can deploy the contents of the `build` folder to any static website hosting service, such as:

- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)
- [GitHub Pages](https://pages.github.com/)
- [Surge](https://surge.sh/)

For detailed deployment instructions, refer to the [Create React App documentation](https://facebook.github.io/create-react-app/docs/deployment).

## Customizing Styles

You can customize the website styles in the following ways:

1. Modify the `.module.less` files in each component directory to adjust specific component styles
2. Edit the global style files in the `src/styles/` directory

## Extending Features

To add new pages or features:

1. Create new page components in the `src/pages/` directory
2. Create any required new components in the `src/components/` directory
3. Create or update related data files in the `src/data/` directory
4. Update `App.jsx` to integrate the new pages or features

## Notes

- After modifying the code, ensure you run `npm start` to test your changes
- Run `npm run build` before deployment to ensure the production version works correctly
- Regularly update dependencies to get the latest features and security fixes