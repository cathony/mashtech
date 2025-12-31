import BreadcrumbNav from '@/components/breadcrumb-nav'
import { createFileRoute } from '@tanstack/react-router'
import { CheckIcon, LaptopIcon } from "lucide-react";


export const Route = createFileRoute(
  '/services/computer-repair/os-installation',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className="bg-purple-100">
      <BreadcrumbNav
        isServicePage
        title="Our OS Installation Service"
        description="Showcasing our expertise in operating system installations for computers."
        icon={<LaptopIcon className="h-10 w-10 text-white" />}
        image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
      />

      <section className="container py-16 px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Professional OS Installation Services
          </h2>
          <p className="text-gray-600">
            At SKILLS&TECH, we specialize in providing top-notch operating
            system installation services for your computers. Whether you need a
            fresh installation or an upgrade to the latest OS, our experienced
            technicians are here to help.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">
            Why Choose Our OS Installation Service?
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start">
              <CheckIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
              <span className="text-gray-700">
                Expert Technicians: Our team has extensive experience in
                installing various operating systems, including Windows, macOS,
                and Linux.
              </span>
            </li>
            <li className="flex items-start">
              <CheckIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
              <span className="text-gray-700">
                Customized Solutions: We tailor our installation process to meet
                your specific needs, ensuring optimal performance and
                compatibility.
              </span>
            </li>
            <li className="flex items-start">
              <CheckIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
              <span className="text-gray-700">
                Data Backup & Recovery: We offer data backup services before
                installation to safeguard your important files and ensure a
                smooth transition.
              </span>
            </li>
            <li className="flex items-start">
              <CheckIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
              <span className="text-gray-700">
                Post-Installation Support: Our service includes
                post-installation support to help you with any questions or
                issues that may arise.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Get Started Today!
          </h2>
          <p className="text-gray-600 mb-8">
            Ready to experience seamless OS installation? Contact us today to
            schedule your service or learn more about how we can assist you.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
}
