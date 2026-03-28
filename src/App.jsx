import React from 'react'
import Card from './Components/card/Card'



function App() {
  
  const jobsOpening = [
  {
    "brandLogo": "https://images.seeklogo.com/logo-png/27/2/google-logo-png_seeklogo-273191.png",
    "name": "Google",
    "datePosted": "2 days ago",
    "post": "Software Engineer, Backend",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$85/hour",
    "location": "Mountain View, CA"
  },
  {
    "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt2A2gxUuygCwnyVZKNiD1kHe32oGYuZrrPg&s",
    "name": "Meta",
    "datePosted": "5 days ago",
    "post": "Product Designer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$75/hour",
    "location": "Menlo Park, CA"
  },
  {
    "brandLogo": "https://static.vecteezy.com/system/resources/thumbnails/019/766/223/small_2x/amazon-logo-amazon-icon-transparent-free-png.png",
    "name": "Amazon",
    "datePosted": "1 week ago",
    "post": "Data Scientist",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$80/hour",
    "location": "Seattle, WA"
  },
  {
    "brandLogo": "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    "name": "Netflix",
    "datePosted": "3 days ago",
    "post": "Software Engineer, UI",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$95/hour",
    "location": "Los Gatos, CA"
  },
  {
    "brandLogo": "https://s3.amazonaws.com/cdn.designcrowd.com/blog/The-Logo-History-of-Apple/1998-black-apple-logo.png",
    "name": "Apple",
    "datePosted": "10 days ago",
    "post": "Hardware Engineer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pay": "$70/hour",
    "location": "Cupertino, CA"
  },
  {
    "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
    "name": "Microsoft",
    "datePosted": "4 days ago",
    "post": "Cloud Solution Architect",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$90/hour",
    "location": "Redmond, WA"
  },
  {
    "brandLogo": "https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/nvidia-color.png",
    "name": "NVIDIA",
    "datePosted": "2 weeks ago",
    "post": "AI Research Scientist",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$100/hour",
    "location": "Santa Clara, CA"
  },
  {
    "brandLogo": "https://www.logo.wine/a/logo/Tesla%2C_Inc./Tesla%2C_Inc.-Logomark-Black-Logo.wine.svg",
    "name": "Tesla",
    "datePosted": "6 days ago",
    "post": "Mechanical Engineer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$65/hour",
    "location": "Austin, TX"
  },
  {
    "brandLogo": "https://static.cdnlogo.com/logos/a/90/adobe.png",
    "name": "Adobe",
    "datePosted": "8 days ago",
    "post": "UX Researcher",
    "tag1": "Part Time",
    "tag2": "Mid Level",
    "pay": "$55/hour",
    "location": "San Jose, CA"
  },
  {
    "brandLogo": "https://iconape.com/wp-content/png_logo_vector/salesforce.png",
    "name": "Salesforce",
    "datePosted": "3 weeks ago",
    "post": "Sales Development Rep",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pay": "$45/hour",
    "location": "San Francisco, CA"
  }
  ];

  return (
    <div className="wrapper">
      <div className='parent'>
        {jobsOpening.map((job , idx)=> {
        return <Card key={idx} job={job} />
      })}
      </div>
    </div>
  )
}

export default App
