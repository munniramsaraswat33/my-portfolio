# Professional Portfolio Website 🚀

A modern, fully responsive portfolio website with an attractive red and black theme, featuring a comprehensive backend API for contact form handling and project showcase.

## Features ✨

- **🎨 Beautiful Red & Black Theme** - Modern, professional design with smooth animations
- **📱 Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- **🛠️ Full Stack Setup** - React-ready frontend with Node.js/Express backend
- **📧 Contact Form Integration** - Backend API to handle contact messages
- **💼 Portfolio Showcase** - 6 featured project cards with tags and links
- **⚡ Performance Optimized** - Fast loading and smooth animations
- **🔗 Social Links** - Built-in social media integration
- **🌙 Professional Dark Theme** - Easy on the eyes with accent colors

## Project Structure 📁

```
portfolio/
├── index.html              # Main frontend (HTML, CSS, JavaScript)
├── backend/
│   ├── server.js           # Express server setup
│   ├── package.json        # Backend dependencies
│   ├── .env.example        # Environment variables template
│   ├── .gitignore          # Git ignore rules
│   ├── routes/
│   │   └── contact.js      # Contact form API endpoint
│   └── README.md           # Backend documentation
└── README.md               # This file
```

## Quick Start 🚀

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- A modern web browser

### Installation & Setup

1. **Navigate to the backend folder:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```bash
cp .env.example .env
```

4. **Start the server:**
```bash
npm start
```

The server will start at `http://localhost:5000`

Visit `http://localhost:5000` in your browser to see your portfolio!

## Development Mode 🔧

For development with auto-reload:

```bash
npm run dev
```

This uses `nodemon` to automatically restart the server when files change.

## API Endpoints 📡

### Health Check
```
GET /api/health
Response: { status: 'OK', message: 'Server is running' }
```

### Contact Form
```
POST /api/contact
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I'm interested in your services..."
}
Response: { status: 'success', message: '...' }
```

## Customization Guide 🎯

### Update Personal Information

Edit `index.html`:
- Change your name in the header (line ~203)
- Update tagline/description (line ~204)
- Modify about section (line ~319)

### Add Your Projects

Edit portfolio cards in `index.html` (line ~220-305):
- Update project title, description, and technologies
- Replace emoji or add images
- Update project links

### Change Color Scheme

Edit CSS variables in `index.html` (line ~21-27):
```css
--primary-red: #e63946;        /* Main red color */
--dark-red: #a4161a;           /* Dark red accent */
--accent-gold: #f1c40f;        /* Gold accent */
```

### Add Email Notifications

Uncomment email code in `backend/routes/contact.js` and configure `.env`:
```
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
PORTFOLIO_EMAIL=your-email@gmail.com
```

## Features in Detail 💡

### Frontend Features
- ✅ Smooth scroll navigation
- ✅ Interactive portfolio cards with hover effects
- ✅ Contact form with validation
- ✅ Animated elements and transitions
- ✅ Mobile-responsive design
- ✅ Social media links

### Backend Features
- ✅ Express.js server
- ✅ CORS enabled for cross-origin requests
- ✅ Contact form validation
- ✅ Error handling
- ✅ Environment configuration
- ✅ Ready for email integration

## Deployment Options 🌐

### Deploy Frontend
- **GitHub Pages** - Free static hosting
- **Netlify** - Drag & drop deployment
- **Vercel** - Optimize for performance
- **AWS S3** - Scalable storage

### Deploy Backend
- **Heroku** - Free tier available
- **Render** - Simple deployment
- **Railway** - Easy setup
- **AWS EC2** - Full control
- **DigitalOcean** - Affordable VPS

## Troubleshooting 🔧

### Problem: "Cannot find module 'express'"
**Solution:** Run `npm install` in the backend folder

### Problem: Port 5000 already in use
**Solution:** Change PORT in `.env` or use:
```bash
PORT=3000 npm start
```

### Problem: Contact form not working
**Solution:** 
1. Ensure backend is running (`npm start`)
2. Check browser console for errors (F12)
3. Verify port number in index.html matches your backend port

### Problem: CORS errors
**Solution:** This is already configured in `server.js`. If issues persist, verify the frontend URL matches backend configuration.

## Environment Variables 🔐

Create a `.env` file in the backend folder:

```
PORT=5000                              # Server port
NODE_ENV=development                   # Environment mode
EMAIL_SERVICE=gmail                    # Email provider (optional)
EMAIL_USER=your-email@gmail.com        # Your email (optional)
EMAIL_PASSWORD=app-password            # App password (optional)
PORTFOLIO_EMAIL=your-email@gmail.com   # Portfolio email (optional)
```

## Future Enhancements 📈

- [ ] Add MongoDB for message storage
- [ ] Implement authentication
- [ ] Add blog section
- [ ] Create admin dashboard
- [ ] Implement search functionality
- [ ] Add dark/light mode toggle
- [ ] Integrate social media feeds
- [ ] Add newsletter subscription

## Technologies Used 🛠️

**Frontend:**
- HTML5
- CSS3 (with animations)
- JavaScript (ES6+)
- Font Awesome Icons

**Backend:**
- Node.js
- Express.js
- CORS
- Dotenv
- Nodemailer (optional)

## License 📄

This project is open source and available under the MIT License.

## Support & Questions 💬

For issues or questions:
1. Check the Troubleshooting section
2. Review error messages in console (F12)
3. Ensure all dependencies are installed
4. Verify Node.js version compatibility

## Tips for Success 💪

1. **Customize everything** - Make it unique to you
2. **Update project links** - Point to real GitHub repos or live demos
3. **Add your skills** - Update the skills section with your tech stack
4. **Professional photos** - Replace emojis with actual screenshots
5. **SEO optimization** - Add meta descriptions and keywords
6. **Regular updates** - Keep your portfolio current

---

**Made with ❤️ for developers**

Happy coding! 🚀
