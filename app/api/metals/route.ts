import { NextResponse } from 'next/server';

const DEMO_API_KEY = process.env.METAL_PRICE_API_KEY || '';

export async function GET() {
  try {
    const apiKey = DEMO_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        success: false,
        error: 'API key required. Get free key at metalpriceapi.com',
        fallback: true
      });
    }

    const response = await fetch(
      `https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=USD&currencies=XAU,XAG,XPT`,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      return NextResponse.json({
        success: false,
        error: `API error: ${response.status}`
      });
    }

    const data = await response.json();

    if (data.success) {
      return NextResponse.json(data);
    }

    return NextResponse.json({
      success: false,
      error: 'Failed to fetch prices'
    });

  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Server error'
    });
  }
}
