# 🔧 FixMate — Smart Device & Home Appliance Repair Platform

**Repair Made Simple**

FixMate is a full-stack web application that connects customers with professional technicians for smart device and home appliance repair services. Customers can explore available services, book repair requests, track job progress, and make secure online payments.

Technicians can manage their repair services, handle customer bookings, and track their earnings. Administrators can manage users, monitor services, and oversee the overall platform.

---

## 🌐 Live Demo

- **Live Website:** [Add Your Live Website URL]
- **Client Repository:** [Add Client GitHub URL]
- **Server Repository:** [Add Server GitHub URL]

---

## ✨ Key Features

### 👤 Authentication & User Management
- Secure authentication using Better Auth.
- User registration and login.
- Role-based access control.
- Three user roles: Customer, Technician, and Admin.
- User profile management.
- Protected dashboard routes.

### 🛠️ Services
- Browse available repair services.
- Search services by title or category.
- Filter services by category.
- Sort services by price and newest.
- View detailed service information.
- Technicians can create, update, and delete their services.
- Admins can review and manage service submissions.
- Only accepted and available services appear publicly.

### 📅 Booking Management
- Customers can request repair services.
- Prevent duplicate active bookings for the same service.
- Customers can track booking status.
- Technicians can manage customer requests.
- Technicians can update job progress.
- Admins can monitor all bookings.

### 💳 Secure Payment
- Integrated Stripe Checkout.
- Customers can pay after a repair job is completed.
- Dynamic payment amount based on the final service price.
- Stripe webhook integration for payment confirmation.
- Payment status tracking.
- Transaction history.

### 📊 Customer Dashboard
- Overview of total requests.
- Active jobs tracking.
- Completed jobs tracking.
- Booking history.
- Payment history.

### 🔧 Technician Dashboard
- Manage personal services.
- View customer bookings.
- Accept or reject service requests.
- Update repair progress.
- Track completed jobs.
- View total earnings.

### 🛡️ Admin Dashboard
- Manage platform users.
- Update user roles.
- Manage repair services.
- Review pending service submissions.
- Review service update requests.
- Manage booking statuses.
- Monitor transactions and total revenue.

### 📱 Responsive Design
- Mobile-friendly interface.
- Tablet and desktop support.
- Clean and modern user interface.
- Consistent design across the platform.

---

## 👥 User Roles

| Role | Permissions |
|---|---|
| Customer | Browse services, create bookings, track repairs, and make payments. |
| Technician | Create and manage services, handle bookings, update job status, and track earnings. |
| Admin | Manage users, services, bookings, service approvals, and transactions. |

---

## 🧰 Technologies Used

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- JWT

### Authentication & Payment
- Better Auth
- Stripe Checkout
- Stripe Webhooks

### Additional Tools
- ImgBB
- Git & GitHub
- Vercel
- Environment Variables

---

## ⚙️ Project Setup

Follow these steps to run FixMate locally.

### 1. Clone the Client Repository

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
cd fixmate-client
```

### 2. Install Client Dependencies

```bash
npm install
```

### 3. Configure Client Environment Variables

Create a `.env.local` file in the client root directory.

```env
NEXT_PUBLIC_SERVER_URL=YOUR_SERVER_URL
```

Add any additional authentication or public configuration variables required by your client setup.

### 4. Run the Client

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

---

## 🖥️ Backend Setup

### 1. Clone the Server Repository

```bash
git clone YOUR_SERVER_REPOSITORY_URL
cd fixmate-server
```

### 2. Install Server Dependencies

```bash
npm install
```

### 3. Configure Server Environment Variables

Create a `.env` file in the server root directory.

```env
PORT=8000

MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=YOUR_JWT_SECRET

STRIPE_SECRET_KEY=YOUR_STRIPE_SECRET_KEY

STRIPE_WEBHOOK_SECRET=YOUR_STRIPE_WEBHOOK_SECRET

CLIENT_URL=http://localhost:3000

IMGBB_API_KEY=YOUR_IMGBB_API_KEY
```

Also configure the Better Auth secret, authentication base URL, and any required OAuth credentials according to your server configuration.

**Important:** Never commit real API keys, database credentials, or secret keys to GitHub.

### 4. Run the Backend

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:8000
```

---

## 🗄️ Database Structure

FixMate uses MongoDB to store application data.

The main application collections are:

| Collection | Description |
|---|---|
| `user` | Stores user information and roles. |
| `services` | Stores technician repair services. |
| `bookings` | Stores customer service bookings and job information. |
| `payments` | Reserved for payment records if a separate payment collection is used. |

Better Auth may also create additional internal collections for authentication sessions, accounts, and verification.

---

## 📌 Booking Status Workflow

A booking can move through the following statuses:

```text
Requested
    ↓
Accepted
    ↓
In Progress
    ↓
Completed
```

Other possible outcomes include:

- Rejected
- Cancelled

### Payment Workflow

```text
Booking Completed
       ↓
Payment Pending
       ↓
Stripe Checkout
       ↓
Payment Successful
       ↓
Payment Status: Paid
```

Payment confirmation is handled through Stripe webhooks.

---

## 🔐 Security

- Role-based access control.
- JWT-based API authorization.
- Protected backend routes.
- Secure authentication with Better Auth.
- Environment-based secret management.
- Stripe webhook verification.
- Server-side validation for important operations.

---

## 🎨 UI & Design

FixMate follows a clean and professional design approach.

**Primary Colors:**

| Color | Hex Code |
|---|---|
| Background | `#FAF9F6` |
| Primary Navy | `#243B53` |
| Accent | `#D28B53` |
| Secondary Accent | `#E4A878` |
| Text Brown | `#8C6548` |

**Design Philosophy:**
- Simple and intuitive navigation.
- Consistent spacing and typography.
- Responsive dashboard layouts.
- User-friendly booking and payment experience.

---

## 🚀 Future Improvements

- Real-time booking notifications.
- Customer and technician reviews.
- Service ratings and feedback.
- Advanced booking analytics.
- More payment options.
- Improved service tracking.

---

## 👨‍💻 Developer

**Pranto Roy**

- GitHub: [Pranto779](https://github.com/Pranto779)
- LinkedIn: [Pranto Roy](https://linkedin.com/in/pranto-roy-b7a7b8245/)

---

## 📄 License

This project was developed as a full-stack web development project for educational and portfolio purposes.