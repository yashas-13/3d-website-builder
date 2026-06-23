import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getDB, getObjectId } from '@/lib/mongodb';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDB();
    const project = await db.collection('projects').findOne({
      _id: await getObjectId(params.id),
      userId: session.user.id,
    });

    if (!project) {
      return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: { ...project, id: project._id.toString(), sceneConfig: JSON.parse(project.sceneConfig) }
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch project' }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const db = await getDB();
    const updateData: Record<string, unknown> = { updatedAt: new Date() };

    if (body.title) updateData.title = body.title;
    if (body.sceneConfig) updateData.sceneConfig = JSON.stringify(body.sceneConfig);
    if (body.publishedSlug) updateData.publishedSlug = body.publishedSlug;
    if (body.publishedUrl) updateData.publishedUrl = body.publishedUrl;

    await db.collection('projects').updateOne(
      { _id: await getObjectId(params.id), userId: session.user.id },
      { $set: updateData }
    );

    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDB();
    await db.collection('projects').deleteOne({
      _id: await getObjectId(params.id),
      userId: session.user.id,
    });

    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete project' }, { status: 500 });
  }
}
