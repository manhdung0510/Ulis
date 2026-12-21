import type { SupportContent } from '@/content/vi/support';

export const supportContentEn: SupportContent = {
  status: 'draft-needs-review',
  resources: [
    {
      id: '115',
      title: 'Medical Emergency 115',
      description: 'Call immediately if you or someone nearby needs urgent medical assistance.',
      phone: '115',
      hours: '24/7',
      status: 'final',
    },
    {
      id: '111',
      title: 'National Child Protection Helpline 111',
      description:
        'Free, confidential listening and protection support for individuals under 18 in Vietnam.',
      phone: '111',
      hours: '24/7',
      status: 'final',
    },
    {
      id: 'ulis-counseling',
      title: 'UPC Counseling & Personal Development Center',
      description:
        'On-campus listening and counseling support for students at VNU University of Languages and International Studies.',
      address: 'Room 400, Lecture Hall B2, VNU University of Languages & International Studies',
      email: 'Upc.tlgd.ulis@gmail.com',
      status: 'draft-needs-review',
    },
  ],
};
