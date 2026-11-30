// ================= SERVICE TYPES =================

export interface Service {
  _id: string;
  title: string;
  category: string;
  image?: string;
  description: string;
  basePrice: number;
  estimatedDuration: string;
  serviceArea: string;
  serviceMode: string;
  technicianName: string;
  technicianEmail?: string;
  isAvailable: boolean;
  approvalStatus: "pending" | "accepted" | "cancelled";

  // Re-Approval System
  hasPendingUpdate?: boolean;
  pendingUpdates?: Partial<Service>;
}

// Service Search, Filter and Sort Parameters
export interface ServiceFilters {
  search?: string;
  category?: string;
  serviceMode?: string;
  sort?: string;
}

// ================= JWT AUTH HELPERS =================

async function getAccessToken(): Promise<string> {
  const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  if (!baseURL) {
    throw new Error("NEXT_PUBLIC_BASE_URL is not configured");
  }

  let cookie = "";

  // Server-side: Forward current session cookie
  if (typeof window === "undefined") {
    const { headers } = await import("next/headers");

    const headersList = await headers();

    cookie = headersList.get("cookie") || "";
  }

  const res = await fetch(`${baseURL}/api/token`, {
    method: "POST",
    credentials: "include",
    cache: "no-store",
    headers: {
      ...(cookie && { Cookie: cookie }),
    },
  });

  if (!res.ok) {
    if (res.status === 401) {
      throw new Error("Unauthorized. Please sign in again.");
    }

    throw new Error("Failed to get access token");
  }

  const data = await res.json();

  if (!data.token || typeof data.token !== "string") {
    throw new Error("Invalid access token response");
  }

  return data.token;
}

export async function authHeaders(): Promise<Record<string, string>> {
  const token = await getAccessToken();

  return {
    Authorization: `Bearer ${token}`,
  };
}

// ================= SERVICE API =================

// Post Service
export const Postservice = async (data: object) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/services`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(await authHeaders()),
      },
      body: JSON.stringify(data),
    }
  );

  const result = await res.json();

  return result;
};

// Get Service By Email
export const getService = async ({
  email,
}: {
  email: string;
}): Promise<Service[]> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/services/${encodeURIComponent(email)}`,
    {
      cache: "no-store",
      headers: {
        ...(await authHeaders()),
      },
    }
  );

  if (!res.ok) {
    const error = await res.text();

    console.error("Get Service Error:", res.status, error);

    throw new Error("Failed to fetch services");
  }

  return res.json();
};

// Get All Services
export const getallServices = async (
  filters: ServiceFilters = {}
): Promise<Service[]> => {
  const params = new URLSearchParams();

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.category) {
    params.set("category", filters.category);
  }

  if (filters.serviceMode) {
    params.set("serviceMode", filters.serviceMode);
  }

  if (filters.sort) {
    params.set("sort", filters.sort);
  }

  const queryString = params.toString();

  const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/services${
    queryString ? `?${queryString}` : ""
  }`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch services");
  }

  return res.json();
};

// Get Service Details
export const ServiceDatails = async ({ id }: { id: string }) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/service/${id}`
  );

  return res.json();
};

// ================= CUSTOMER API =================

// Booking
export const BookingPost = async ({ data }: { data: object }) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/booking`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(await authHeaders()),
        },
        body: JSON.stringify(data),
      }
    );

    const result = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Booking failed",
      };
    }

    return result;
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
};

// Get Customer Bookings
export const getBookingEmail = async ({ email }: { email: string }) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/booking/${encodeURIComponent(email)}`,
    {
      cache: "no-store",
      headers: {
        ...(await authHeaders()),
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch booking data");
  }

  return res.json();
};

// Delete Booking
export const BookingDelete = async ({ id }: { id: string }) => {
  const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/bookingDelete/${id}`;

  console.log("Delete URL:", url);

  const res = await fetch(url, {
    method: "DELETE",
    headers: {
      ...(await authHeaders()),
    },
  });

  const text = await res.text();

  console.log("Response Status:", res.status);
  console.log("Response:", text);

  if (!res.ok) {
    throw new Error(text || "Failed to delete booking");
  }

  return text ? JSON.parse(text) : {};
};

// ================= TECHNICIAN API =================

// Get Technician Bookings
export const getTechnicianBookings = async ({
  email,
}: {
  email: string;
}) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/technician-bookings/${encodeURIComponent(email)}`,
    {
      cache: "no-store",
      headers: {
        ...(await authHeaders()),
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch technician bookings");
  }

  return res.json();
};

// Edit Service
export const UpdateService = async ({
  id,
  data,
}: {
  id: string;
  data: Record<string, unknown>;
}) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/service/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(await authHeaders()),
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to update service");
  }

  return await res.json();
};

// Delete Service
export const serviceDelete = async ({ id }: { id: string }) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/serviceDelete/${id}`,
    {
      method: "DELETE",
      headers: {
        ...(await authHeaders()),
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    console.log("Delete API Error:", data);

    throw new Error(data.message || "Failed to delete service");
  }

  return data;
};

// ================= ADMIN USER API =================

export const AllUser = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/user`,
    {
      headers: {
        ...(await authHeaders()),
      },
    }
  );

  return res.json();
};

// Update User Role
export const updateUserRole = async ({
  id,
  role,
}: {
  id: string;
  role: "admin" | "customer" | "technician";
}) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/user/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(await authHeaders()),
      },
      body: JSON.stringify({ role }),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to update user role");
  }

  return res.json();
};

// Delete User
export const deleteUser = async ({ id }: { id: string }) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/users/${id}`,
    {
      method: "DELETE",
      headers: {
        ...(await authHeaders()),
      },
    }
  );

  if (!res.ok) {
    const error = await res.text();

    throw new Error(error || "Failed to delete user");
  }

  return res.json();
};

// ================= BOOKING STATUS API =================

// Update Booking Status
export const UpdateBookingStatus = async ({
  id,
  status,
  finalAmount,
}: {
  id: string;
  status?: string;
  finalAmount?: number;
}) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/booking-status/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(await authHeaders()),
      },
      body: JSON.stringify({
        ...(status !== undefined && { status }),
        ...(finalAmount !== undefined && { finalAmount }),
      }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update booking");
  }

  return data;
};

// Update Service Status
export const UpdateServiceStatus = async ({
  id,
  approvalStatus,
}: {
  id: string;
  approvalStatus: "pending" | "accepted" | "cancelled";
}) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/service-status/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(await authHeaders()),
      },
      body: JSON.stringify({ approvalStatus }),
    }
  );

  const text = await res.text();

  console.log("Response Status:", res.status);
  console.log("Response Body:", text);

  const data = text ? JSON.parse(text) : {};

  if (!res.ok) {
    throw new Error(data.message || `Request failed: ${res.status}`);
  }

  return data;
};

// Get All Bookings (Admin)
export const getAllBookings = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/booking`,
    {
      cache: "no-store",
      headers: {
        ...(await authHeaders()),
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch bookings");
  }

  return res.json();
};

// ================= SERVICE RE-APPROVAL API =================

// Get Pending Service Updates (Admin)
export const getPendingServiceUpdates = async (): Promise<Service[]> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/pending-service-updates`,
    {
      cache: "no-store",
      headers: {
        ...(await authHeaders()),
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch pending service updates");
  }

  return res.json();
};

// Admin Approve / Reject Service Update
export const reviewServiceUpdate = async ({
  id,
  action,
}: {
  id: string;
  action: "approve" | "reject";
}) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/service-update-review/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(await authHeaders()),
      },
      body: JSON.stringify({ action }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to review service update");
  }

  return data;
};