import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { editScene } from '@/lib/ai';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { scene, command } = await req.json();
    if (!scene || !command) {
      return NextResponse.json({ success: false, error: 'Scene and command required' }, { status: 400 });
    }

    const result = await editScene(scene, command);
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Edit failed' }, { status: 500 });
  }
}
