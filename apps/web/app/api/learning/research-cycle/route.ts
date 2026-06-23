import { NextResponse } from 'next/server';
import { autoResearch } from '../../../../lib/learning-engine';

export async function POST() {
  try {
    const report = await autoResearch.runResearchCycle();
    const status = autoResearch.getStatus();
    return NextResponse.json({ success: true, data: { report, status } });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function GET() {
  try {
    const status = autoResearch.getStatus();
    return NextResponse.json({ success: true, data: status });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
