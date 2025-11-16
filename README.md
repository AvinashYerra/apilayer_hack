# Remote Jobs Portal

A modern, responsive web application for discovering and browsing remote job opportunities from around the world. Built with vanilla HTML, CSS, and JavaScript, powered by the [Jobicy API](https://jobicy.com).

## Features

- 🔍 **Advanced Search & Filtering**
  - Search by keywords (job title, description)
  - Filter by geographic region (USA, Canada, UK, Europe, Asia, Australia)
  - Filter by industry (Marketing, Development, Design, Customer Support, etc.)
  - Adjustable number of results (10-100 jobs)

- 🎨 **Modern UI/UX**
  - Clean, responsive design that works on all devices
  - Beautiful gradient header and card-based layout
  - Smooth animations and hover effects
  - Intuitive filtering interface

- 📋 **Comprehensive Job Information**
  - Job title and company name with logo
  - Job type (Full-time, Part-time, Contract, Internship)
  - Seniority level
  - Geographic restrictions
  - Industry/category
  - Full job description with expand/collapse
  - Salary information (when available)
  - Publication date
  - Direct link to apply

- ⚡ **Fast & Efficient**
  - Direct API integration with Jobicy
  - Real-time search results
  - Loading states and error handling
  - No backend required - pure frontend solution

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required!

### Installation

1. Clone or download this repository:
   ```bash
   git clone <repository-url>
   cd remo-job
   ```

2. Open `index.html` in your web browser:
   - Simply double-click the `index.html` file, or
   - Use a local web server (recommended for development):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (with http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. Navigate to `http://localhost:8000` in your browser

## Usage

1. **Search for Jobs**: Enter keywords in the search box (e.g., "Python", "Marketing", "Design")

2. **Filter by Region**: Select a geographic region from the dropdown

3. **Filter by Industry**: Choose an industry category

4. **Adjust Results**: Select how many jobs you want to see (10-100)

5. **Click "Search Jobs"**: View the results in the grid below

6. **Explore Jobs**: 
   - Click "Read more" to expand job descriptions
   - Click "View Job →" to open the job posting in a new tab

## API Integration

This application uses the [Jobicy API v2](https://jobicy.com/api/v2/remote-jobs) to fetch remote job listings.

### API Endpoint
```
GET https://jobicy.com/api/v2/remote-jobs
```

### Query Parameters
- `count` - Number of listings (1-100, default: 100)
- `geo` - Filter by region (e.g., usa, canada, uk)
- `industry` - Filter by category (e.g., marketing, development)
- `tag` - Search by keywords

### Example API Call
```
https://jobicy.com/api/v2/remote-jobs?count=20&geo=usa&industry=marketing&tag=seo
```

## Project Structure

```
remo-job/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # API integration and functionality
└── README.md       # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **Jobicy API** - Remote job listings data source

## Features in Detail

### Job Cards Display
Each job card shows:
- Company logo (with fallback)
- Job title and company name
- Job type badge (color-coded)
- Seniority level badge
- Geographic location
- Industry category
- Job excerpt
- Full description (expandable)
- Salary range (if available)
- Publication date
- Direct application link

### Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly interface
- Optimized for tablets and desktops

## Customization

### Adding More Regions
Edit the `geo-filter` select in `index.html`:
```html
<option value="new-region">New Region</option>
```

### Adding More Industries
Edit the `industry-filter` select in `index.html`:
```html
<option value="new-industry">New Industry</option>
```

### Styling
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* ... more variables */
}
```

## Troubleshooting

### CORS Issues
If you encounter CORS errors when opening `index.html` directly, use a local web server instead (see Installation section).

### API Not Responding
- Check your internet connection
- Verify the Jobicy API is accessible
- Check browser console for error messages

### Jobs Not Loading
- Open browser developer tools (F12)
- Check the Console tab for errors
- Verify the API endpoint is correct

## License

This project is open source and available for personal and commercial use.

## Credits

- **Jobicy** - For providing the excellent remote jobs API
- **Google Fonts** - Inter font family
- Built with ❤️ for remote workers everywhere

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## Support

For issues related to:
- **This application**: Open an issue in this repository
- **Jobicy API**: Visit [Jobicy.com](https://jobicy.com) for API documentation and support

---

**Happy job hunting! 🚀**

