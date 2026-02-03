import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const branches = [{
    name: 'Bhekrai Nagar',
    phone: '919595989374',
    message: 'Hello! I would like to book an appointment at Bhekrai Nagar clinic.'
  }, {
    name: 'Gadital',
    phone: '919595989374',
    message: 'Hello! I would like to book an appointment at Gadital clinic.'
  }];
  return /*#__PURE__*/_jsxs("div", {
    className: "fixed bottom-6 right-6 z-50",
    children: [isOpen && /*#__PURE__*/_jsxs("div", {
      className: "mb-4 bg-white rounded-2xl shadow-2xl border border-[#0A2351]/10 overflow-hidden w-72 animate-in slide-in-from-bottom-5",
      children: [/*#__PURE__*/_jsx("div", {
        className: "bg-[#25D366] p-4",
        children: /*#__PURE__*/_jsxs("div", {
          className: "flex items-center justify-between",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "text-white font-semibold",
            children: "Chat with us"
          }), /*#__PURE__*/_jsx("button", {
            onClick: () => setIsOpen(false),
            className: "text-white/80 hover:text-white",
            children: /*#__PURE__*/_jsx(X, {
              className: "w-5 h-5"
            })
          })]
        })
      }), /*#__PURE__*/_jsx("div", {
        className: "p-4 space-y-3",
        children: branches.map((branch, index) => /*#__PURE__*/_jsx("a", {
          href: `https://wa.me/${branch.phone}?text=${encodeURIComponent(branch.message)}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "block p-3 rounded-lg border border-[#0A2351]/10 hover:bg-[#F0F7FF] transition-colors group",
          children: /*#__PURE__*/_jsxs("div", {
            className: "flex items-center gap-3",
            children: [/*#__PURE__*/_jsx("div", {
              className: "w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0",
              children: /*#__PURE__*/_jsx(MessageCircle, {
                className: "w-5 h-5 text-white"
              })
            }), /*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("div", {
                className: "font-medium text-[#0A2351] text-sm",
                children: branch.name
              }), /*#__PURE__*/_jsx("div", {
                className: "text-xs text-[#0A2351]/60",
                children: "Click to chat"
              })]
            })]
          })
        }, index))
      })]
    }), /*#__PURE__*/_jsx("button", {
      onClick: () => setIsOpen(!isOpen),
      className: "w-16 h-16 bg-[#25D366] hover:bg-[#20BA5A] rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110",
      children: /*#__PURE__*/_jsx(MessageCircle, {
        className: "w-8 h-8 text-white"
      })
    })]
  });
}