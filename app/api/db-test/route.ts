import { NextResponse } from 'next/server';
import mongoose from 'mongoose';

export async function POST() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    return NextResponse.json({ error: 'MONGODB_URI not found' }, { status: 500 });
  }

  try {
    // Attempt to connect (using a fresh connection to avoid cache for the test)
    await mongoose.connect(MONGODB_URI);
    
    // Check connection state
    const isConnected = mongoose.connection.readyState === 1;

    if (isConnected) {
      return NextResponse.json({ message: 'Database connection successful' }, { status: 200 });
    } else {
      return NextResponse.json({ error: 'Database connection pending or failed' }, { status: 500 });
    }
  } catch (error: any) {
    console.error('Database Test Error:', error);
    return NextResponse.json({ 
      error: 'Database connection failed', 
      details: error.message,
      code: error.code 
    }, { status: 500 });
  }
}

export async function GET() {
  return POST();
}
