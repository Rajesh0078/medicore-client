"use client";

import { createContext, useContext } from "react";

const TenantContext = createContext(null);

export function TenantProvider({ organization, subdomain, children }) {
  return (
    <TenantContext.Provider value={{ organization, subdomain }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error("useTenant must be used inside TenantProvider");
  }
  return context;
}
