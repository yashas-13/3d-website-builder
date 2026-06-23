import { NextResponse } from 'next/server';
import { getDB } from '@/lib/mongodb';

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  try {
    const db = await getDB();
    const project = await db.collection('projects').findOne(
      { publishedSlug: params.slug },
      { projection: { title: 1, sceneConfig: 1, publishedUrl: 1 } }
    );

    if (!project) {
      return NextResponse.json({ success: false, error: 'Site not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: {
        title: project.title,
        sceneConfig: JSON.parse(project.sceneConfig),
        publishedUrl: project.publishedUrl,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to load site' }, { status: 500 });
  }
}
