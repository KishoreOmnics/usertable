/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { Fragment, useEffect, useState } from 'react';
import { Breadcrumb } from '@/layouts/demo1/components/breadcrumb';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Header } from '@/layouts/demo1/components/header';
import { PageMenu } from '@/pages/public-profile';
import { DropdownMenu9 } from '@/partials/dropdown-menu/dropdown-menu-9';
import { Navbar, NavbarActions } from '@/partials/navbar/navbar';
import { RiCheckboxCircleFill } from '@remixicon/react';
import { useFormik } from 'formik';
import {
  Calendar,
  Check,
  ChevronDown,
  Dot,
  EllipsisVertical,
  Filter,
  GitBranch,
  Plus,
  Search,
  SearchCheck,
  Tag,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { Checkbox } from 'radix-ui';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { toAbsoluteUrl } from '@/lib/helpers';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/components/ui/command';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Container } from '@/components/common/container';
import { IProjects2Item, Projects2, TeamMember } from './components';
import DashboardOverviewCard from './components/HeroDashboard';

// Validation
const projectSchema = Yup.object({
  name: Yup.string().required('Project name is required'),
  description: Yup.string().required('Description is required'),
  startDate: Yup.string().required('Start date is required'),
  endDate: Yup.string()
    .required('End date is required')
    .test('after-start', 'End date must be after start date', function (value) {
      const { startDate } = this.parent;
      return !startDate || !value || new Date(value) >= new Date(startDate);
    }),
});

export function ProjectColumn3Page() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [memberDropdownOpen, setMemberDropdownOpen] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState<TeamMember[]>([]);

  // Initial
  interface StatusItem {
    Status: string;
    color: string;
  }
  const data = [
    { name: 'Upcoming', value: 5, color: '#FFC700' },

    { name: 'In Progress', value: 6, color: '#009EF7' },
    { name: 'Completed', value: 7, color: '#50CD89' },
  ];
  const statusCounts: StatusItem[] = [
    { Status: 'Upcoming', color: '#FFD700' },
    { Status: 'In Progress', color: '#1E90FF' },
    { Status: 'Completed', color: '#32CD32' },
  ];
  const [projects, setProjects] = useState<IProjects2Items>([
    {
      slug: 'om-1',
      logo: 'plurk.svg',
      name: 'OM-1',
      description: 'Real-time photo sharing app',
      startDate: '2025-03-06',
      endDate: '2025-12-21',
      status: { label: 'In Progress', variant: 'primary' },
      progress: { variant: 'bg-primary', value: 55 },
      team: {
        size: 'size-[30px]',
        group: [
          { filename: '300-4.png' },
          { filename: '300-2.png' },
          {
            fallback: 'S',
            variant: 'text-primary-foreground ring-background bg-primary',
          },
        ],
      },
    },
    {
      slug: 'tm-2',
      logo: 'telegram.svg',
      name: 'Evolve',
      description: 'Analytics for social campaigns',
      startDate: '2025-02-01',
      endDate: '2025-09-10',
      status: { label: 'Completed', variant: 'success' },
      progress: { variant: 'bg-success', value: 100 },
      team: {
        size: 'size-[30px]',
        group: [{ filename: '300-1.png' }, { filename: '300-3.png' }],
      },
    },
    {
      slug: 'tm-2',
      logo: 'telegram.svg',
      name: 'Project-3',
      description: 'Analytics for social campaigns',
      startDate: '2024-02-01',
      endDate: '2025-11-10',
      status: { label: 'In Progress', variant: 'primary' },
      progress: { variant: 'bg-primary', value: 55 },
      team: {
        size: 'size-[30px]',
        group: [
          { filename: '300-4.png' },
          { filename: '300-2.png' },
          {
            fallback: 'S',
            variant: 'text-primary-foreground ring-background bg-primary',
          },
        ],
      },
    },
    {
      slug: 'om-1',
      logo: 'plurk.svg',
      name: 'Measure',
      description: 'Real-time photo sharing app',
      startDate: '2025-03-06',
      endDate: '2025-12-21',
      status: { label: 'In Progress', variant: 'primary' },
      progress: { variant: 'bg-primary', value: 55 },
      team: {
        size: 'size-[30px]',
        group: [
          { filename: '300-4.png' },
          { filename: '300-2.png' },
          {
            fallback: 'S',
            variant: 'text-primary-foreground ring-background bg-primary',
          },
        ],
      },
    },
    {
      slug: 'om-1',
      logo: 'figma.svg',
      name: 'Project-4',
      description: 'Real-time photo sharing app',
      startDate: '2025-03-06',
      endDate: '2025-12-21',
      status: { label: 'In Progress', variant: 'primary' },
      progress: { variant: 'bg-primary', value: 55 },
      team: {
        size: 'size-[30px]',
        group: [
          { filename: '300-4.png' },
          { filename: '300-2.png' },
          {
            fallback: 'S',
            variant: 'text-primary-foreground ring-background bg-primary',
          },
        ],
      },
    },
    // {
    //   logo: 'figma.svg',
    //   name: 'UI Revamp Project',
    //   description: 'Redesigning product interface using Metronic style',
    //   startDate: '2025-10-01',
    //   endDate: '2026-01-20',
    //   status: { label: 'Upcoming', variant: 'secondary' },
    //   progress: { variant: 'bg-secondary', value: 0 },
    //   team: {
    //     size: 'size-[30px]',
    //     group: [
    //       { filename: '300-6.png' },
    //       {
    //         fallback: 'K',
    //         variant: 'text-primary-foreground ring-background bg-warning',
    //       },
    //     ],
    //   },
    // },
  ]);

  // Dummy ( API )
  const existingMembers = [
    { filename: '300-1.png', name: 'Kishore' },
    { filename: '300-2.png', name: 'Rahul' },
    { filename: '300-3.png', name: 'Ramu' },
    {
      fallback: 'S',
      name: 'Sam',
      variant: 'text-primary-foreground ring-background bg-primary',
    },
  ];

  //  Formik
  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      startDate: '',
      endDate: '',
      status: 'in-progress',
    },
    validationSchema: projectSchema,
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: async (values) => {
      //   API call
      // await api.post('/projects', values);

      const statusMap: Record<
        'in-progress' | 'completed' | 'upcoming',
        {
          label: string;
          variant:
            | 'primary'
            | 'destructive'
            | 'secondary'
            | 'info'
            | 'success'
            | 'warning'
            | null
            | undefined;
        }
      > = {
        'in-progress': { label: 'In Progress', variant: 'primary' },
        completed: { label: 'Completed', variant: 'success' },
        upcoming: { label: 'Upcoming', variant: 'secondary' },
      };

      const newProject: IProjects2Item = {
        slug: '',
        logo: 'default.svg',
        name: values.name,
        description: values.description,
        startDate: values.startDate,
        endDate: values.endDate,
        status: statusMap[values.status as keyof typeof statusMap],
        progress: { variant: 'bg-primary', value: 0 },
        team: { size: 'size-[30px]', group: selectedMembers },
      };

      setProjects((prev: any) => [...prev, newProject]);
      toast.custom(
        (t) => (
          <Alert variant="success" icon="info" onClose={() => toast.dismiss(t)}>
            <AlertIcon>
              <RiCheckboxCircleFill />
            </AlertIcon>
            <AlertTitle>{`Project-${values.name} added Successfully`}</AlertTitle>
          </Alert>
        ),

        {
          position: 'top-right',
        },
      );
      setIsOpen(false);
      formik.resetForm();
      setSelectedMembers([]);
    },
  });
  useEffect(() => {
    formik.resetForm();
  }, [isOpen]);
  // Member handlers
  const handleMemberSelect = (member: TeamMember) => {
    if (!selectedMembers.some((m) => m.name === member.name)) {
      setSelectedMembers([...selectedMembers, member]);
    }
  };
  const handleRemoveMember = (member: TeamMember) => {
    setSelectedMembers(selectedMembers.filter((m) => m.name !== member.name));
  };

  // Hero Image
  const image = (
    <img
      src={toAbsoluteUrl('/media/avatars/300-1.png')}
      className="rounded-full border-3 border-success h-[100px]"
      alt="profile"
    />
  );

  // useEffect(() => {
  //   toast('New Project Added');
  // }, []);
  return (
    <Fragment>
      <Container>
        {/* <DashboardOverviewCard /> */}
        {/* <UserHero
        name="Jenny Klabber"
        image={image}
        info={[
          { label: 'KeenThemes', icon: Zap },
          { label: 'SF, Bay Area', icon: MapPin },
          { email: 'jenny@kteam.com', icon: Mail },
        ]}
      /> */}

        <Navbar>
          <div />
          <NavbarActions>
            <div className="relative">
              <Search className="size-4 text-muted-foreground absolute start-3 top-1/2 -translate-y-1/2" />
              <Input
                placeholder="Search Projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ps-9 w-40"
              />
              {searchQuery.length > 0 && (
                <Button
                  mode="icon"
                  variant="ghost"
                  className="absolute end-1.5 top-1/2 -translate-y-1/2 h-6 w-6"
                  onClick={() => setSearchQuery('')}
                >
                  <X />
                </Button>
              )}
            </div>
            {/* <DropdownMenu9
              trigger={
                <Button variant="outline" mode="icon">
                  <EllipsisVertical />
                </Button>
              }
            /> */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  <Filter />
                  Filters
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-fit" align="start">
                <div className="space-y-3">
                  {/* <div className="text-xs font-medium text-muted-foreground">
                    Filters
                  </div> */}
                  {data.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col items-center gap-3.5 "
                    >
                      <Label
                        htmlFor={item.name}
                        className="grow flex items-center justify-between font-normal gap-1.5 border-b-1 cursor-pointer "
                      >
                        <Dot color={item.color} size={26} />

                        {item.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <Button onClick={() => setIsOpen(true)}>
              <Users /> Create Project
            </Button>
          </NavbarActions>
        </Navbar>
      </Container>

      <Container>
        <Projects2 projects={projects} setProjects={setProjects} />
      </Container>

      {/* New Project Modal */}
      <Dialog
        open={isOpen}
        onOpenChange={(val) => {
          if (!val) {
            formik.resetForm();
            setSelectedMembers([]);
            setMemberDropdownOpen(false);
          }
          setIsOpen(val);
        }}
      >
        <DialogContent
          className="
      sm:max-w-2xl w-full
      p-0 rounded-xl
      border border-border
      bg-card shadow-sm
      flex flex-col overflow-hidden
    "
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            setTimeout(() => {
              const input =
                document.querySelector<HTMLInputElement>('input[name="name"]');
              input?.focus();
            }, 150);
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <DialogTitle className="text-lg font-semibold text-foreground">
              Create New Project{' '}
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setMemberDropdownOpen(false);
                formik.resetForm();
                setIsOpen(false);
              }}
            >
              <X className="size-4" />
            </Button>
          </div>

          {/* Body */}
          <form onSubmit={formik.handleSubmit}>
            <div className="flex flex-col gap-5 px-6 py-5">
              {/* Project Name */}
              <div>
                <Input
                  name="name"
                  placeholder="Project name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`text-lg font-semibold border-0 border-b rounded-none focus-visible:ring-0 px-0 ${
                    formik.touched.name && formik.errors.name
                      ? 'border-destructive'
                      : 'border-transparent'
                  }`}
                />
                {formik.touched.name && formik.errors.name && (
                  <p className="text-xs text-destructive mt-1">
                    {formik.errors.name}
                  </p>
                )}
              </div>

              {/* Summary */}
              <Input
                name="summary"
                placeholder="Add a short summary..."
                className="text-sm text-muted-foreground border-0 border-b rounded-none focus-visible:ring-0 px-0"
                value={formik.values.description}
                onChange={formik.handleChange}
              />

              {/* Chips Row */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="gap-0.5 text-xs"
                >
                  <Dot className="size-4 text-warning" /> Status
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-0.5 text-xs"
                >
                  <EllipsisVertical className="size-3" /> Priority
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-xs"
                >
                  <Users className="size-3" /> Members
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-xs"
                >
                  <Zap className="size-3" /> Manager
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-xs"
                >
                  <Calendar className="size-3" /> Start
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-xs"
                >
                  <Calendar className="size-3" /> End
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-xs"
                >
                  <Tag className="size-3" /> Labels
                </Button>
              </div>

              {/* Description */}
              <div>
                <textarea
                  name="description"
                  placeholder="Write a description, a project brief, or collect ideas..."
                  rows={8}
                  className="w-full text-sm rounded-md border border-input bg-background px-3 py-2 resize-none focus:ring-1 focus:ring-primary"
                  value={formik.values.description}
                  onChange={formik.handleChange}
                />
                {formik.touched.description && formik.errors.description && (
                  <p className="text-xs text-destructive mt-1">
                    {formik.errors.description}
                  </p>
                )}
              </div>

              {/* Milestones */}
              {/* <div className="border border-border rounded-md">
                <div className="flex items-center justify-between p-3 cursor-pointer">
                  <span className="text-sm font-medium">Milestones</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground"
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
              </div> */}
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-2 border-t border-border px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setMemberDropdownOpen(false);
                  formik.resetForm();
                  setIsOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button type="submit">Create Project</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </Fragment>
  );
}
