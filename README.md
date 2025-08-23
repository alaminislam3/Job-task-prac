# NextJS Coffee Shop

## Short Project Description
This is a simple coffee e-commerce website built with **Next.js** where users can browse and buy coffee products. Users can register, login, view coffee details, and make purchases. SweetAlert2 is used for notifications and MongoDB is used for data storage.

## Technologies Used
- Next.js 15
- React 19
- MongoDB
- bcrypt (for password hashing)
- SweetAlert2 (for alerts)
- React Icons

## 📌 Route Summary - CoffeeLover

- `/` → **Home Page**  
  - Basic landing page of the website.

- `/products` → **Product Page**  
  - Displays all available coffee items.  
  - Each coffee card has a **Details** button to see more info.  

- `/products/[id]` → **Product Details Page**  
  - Shows detailed information of a selected coffee item.  

- `/dashboard/add-product` → **Add Product Page** *(Coming Soon)*  
  - Will allow authenticated users to add a new coffee product.


## Setup & Installation Instructions

1. Clone the repository:
```bash
git clone <your-repo-url>

2.cd nextjs-job-task
3.npm install
4.MONGODB_URI=youruri GOOGLE_CLIENT_ID=your client id GOOGLE_CLIENT_SECRET=your client GOOGLE_CLIENT_SECRET NEXTAUTH_SECRET=HvRCT8idQAWeb7TZ DB_NAME=SCIC_TASK
5.npm run dev

