"use client";

import Header from "@/components/header";
import React from "react";
import EntryHeading from "@/components/entryHeading";

export default function JournalLayout({ children }: Readonly<{ children: React.ReactNode }>) {

    return (
        <div className="w-full h-full">
            <Header Component={<EntryHeading />}/>
            {children}
        </div>
    )
}