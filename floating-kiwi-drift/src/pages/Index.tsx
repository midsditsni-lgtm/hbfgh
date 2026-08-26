"use client";

import React from 'react';
import { SecurityWindow } from '@/components/SecurityWindow';
import { MadeWithDyad } from '@/components/made-with-dyad';

const Index = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <SecurityWindow />
      <MadeWithDyad />
    </div>
  );
};

export default Index;