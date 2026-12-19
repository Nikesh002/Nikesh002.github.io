import { COURSES, RESOURCES } from '../config/site';
import { getPublishedPosts } from '../lib/posts';

export async function GET() {
  const posts = await getPublishedPosts();

  const entries = [
    ...posts.map((post) => ({
      type: 'Article',
      title: post.data.title,
      description: post.data.description,
      category: post.data.category,
      tags: post.data.tags,
      url: `/blog/${post.id}/`,
    })),
    ...COURSES.map((course) => ({
      type: 'Course',
      title: course.title,
      description: course.description,
      category: 'Courses',
      tags: course.topics,
      url: `/courses/#${course.slug}`,
    })),
    ...RESOURCES.map((res) => ({
      type: 'Resource',
      title: res.title,
      description: res.description,
      category: 'Open Source',
      tags: res.stats,
      url: `/resources/#${res.slug}`,
    })),
    {
      type: 'Page',
      title: 'About Nikesh Thorat — Experience, Certifications & Recommendations',
      description:
        'Lead / Senior Data Engineer (8+ yrs) specializing in GCP (BigQuery, Dataflow, Cloud Composer), Snowflake, cross-tenant migrations, Databricks & Claude Architect certifications.',
      category: 'About',
      tags: ['Nikesh Thorat', 'GCP', 'Snowflake', 'Databricks', 'Cognizant', 'BigQuery', 'Dataflow', 'Divestiture'],
      url: '/about/',
    },
  ];

  return new Response(JSON.stringify(entries), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
