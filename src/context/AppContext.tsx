import React, { createContext, useContext, useReducer } from "react";
import type { User, View, SubView, AdminSubView, Tagihan, BillingDetail, CrudAction } from "../types";

type State = {
  currentView: View;
  email: string;
  password: string;
  name: string;
  subView: SubView;
  adminSubView: AdminSubView;
  searchQuery: string;
  searchQueryBilling: string;
  searchQueryTagihan: string;
  currentUser: User | null;
  isAdmin: boolean;
  currentCrudAction: CrudAction | null;
  currentTagihanItem: Tagihan | null;
  currentBillingItem: BillingDetail | null;
};

// Buat type untuk item payload CRUD
type CrudItem = Tagihan | BillingDetail;

type Action =
  | { type: "SET_VIEW"; payload: View }
  | { type: "SET_EMAIL"; payload: string }
  | { type: "SET_PASSWORD"; payload: string }
  | { type: "SET_NAME"; payload: string }
  | { type: "SET_SUB_VIEW"; payload: SubView }
  | { type: "SET_ADMIN_SUB_VIEW"; payload: AdminSubView }
  | { type: "SET_SEARCH_QUERY"; payload: string }
  | { type: "SET_SEARCH_QUERY_BILLING"; payload: string }
  | { type: "SET_SEARCH_QUERY_TAGIHAN"; payload: string }
  | { type: "SET_CURRENT_USER"; payload: User | null }
  | { type: "SET_IS_ADMIN"; payload: boolean }
  | { type: "LOGOUT" }
  | { type: "SET_CRUD_ACTION"; payload: { action: CrudAction | null; type: "tagihan" | "billing"; item?: CrudItem } }
  | { type: "UPDATE_TAGIHAN_LIST"; payload: Tagihan[] }
  | { type: "UPDATE_BILLING_LIST"; payload: BillingDetail[] };

const initialState: State = {
  currentView: "login",
  email: "",
  password: "",
  name: "",
  subView: "dashboard",
  adminSubView: "customers",
  searchQuery: "",
  searchQueryBilling: "",
  searchQueryTagihan: "",
  currentUser: null,
  isAdmin: false,
  currentCrudAction: null,
  currentTagihanItem: null,
  currentBillingItem: null,
};

const AppContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

const appReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_VIEW":
      return { ...state, currentView: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    case "SET_PASSWORD":
      return { ...state, password: action.payload };
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_SUB_VIEW":
      return { ...state, subView: action.payload };
    case "SET_ADMIN_SUB_VIEW":
      return { ...state, adminSubView: action.payload };
    case "SET_SEARCH_QUERY":
      return { ...state, searchQuery: action.payload };
    case "SET_SEARCH_QUERY_BILLING":
      return { ...state, searchQueryBilling: action.payload };
    case "SET_SEARCH_QUERY_TAGIHAN":
      return { ...state, searchQueryTagihan: action.payload };
    case "SET_CURRENT_USER":
      return { ...state, currentUser: action.payload };
    case "SET_IS_ADMIN":
      return { ...state, isAdmin: action.payload };
    case "LOGOUT":
      return {
        ...initialState,
        currentView: "login",
      };
    case "SET_CRUD_ACTION": {
      const { action: crudAction, type, item } = action.payload;
      if (type === "tagihan") {
        return {
          ...state,
          currentCrudAction: crudAction,
          currentTagihanItem: item as Tagihan | undefined || null,
        };
      } else if (type === "billing") {
        return {
          ...state,
          currentCrudAction: crudAction,
          currentBillingItem: item as BillingDetail | undefined || null,
        };
      }
      return state;
    }
    case "UPDATE_TAGIHAN_LIST": {
      const updatedUsersWithNewTagihan = state.currentUser ? {
        ...state.currentUser,
        tagihan: action.payload
      } : state.currentUser;
      return {
        ...state,
        currentUser: updatedUsersWithNewTagihan,
      };
    }
    case "UPDATE_BILLING_LIST": {
      const updatedUsersWithNewBilling = state.currentUser ? {
        ...state.currentUser,
        billing: action.payload
      } : state.currentUser;
      return {
        ...state,
        currentUser: updatedUsersWithNewBilling,
      };
    }
    default:
      return state;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Suppress react-refresh error karena useAppContext adalah hook, bukan komponen
// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => useContext(AppContext);