"use client";

import { use, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";

import {
  XMarkIcon,
  ChevronDownIcon,
  FunnelIcon,
  MinusIcon,
  PlusIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";

import mensKurtaData from "../../../Datas/mens_kurta";
import ProductCard from "./ProductCard";
import { filters, singleFilters } from "./Filtersdata";
import FilterListIcon from "@mui/icons-material/FilterList";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const sortOptions = [
  { name: "Price: Low to High", href: "#" },
  { name: "Price: High to Low", href: "#" },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Product() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleFilter = (value, sectionId) => {
    const searchParams = new URLSearchParams(location.search);

    let filterValue = searchParams.getAll(sectionId);

    if (filterValue.length > 0 && filterValue[0].split(",").includes(value)) {
      filterValue = filterValue[0].split(",").filter((item) => item !== value);

      if (filterValue.length === 0) {
        searchParams.delete(sectionId);
      }
    } else {
      filterValue = filterValue.length > 0 ? filterValue[0].split(",") : [];
      filterValue.push(value);
    }

    if (filterValue.length > 0) {
      searchParams.set(sectionId, filterValue.join(","));
    }

    const queryString = searchParams.toString();

    navigate(`${location.pathname}?${queryString}`);
  };
  const handleRadioFilterChange = (event, sectionId) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set(sectionId, event.target.value);
    const queryString = searchParams.toString();
    navigate(`${location.pathname}?${queryString}`);
  };

  return (
    <div className="bg-white">
      {/* MOBILE FILTER */}
      <Dialog
        open={mobileFiltersOpen}
        onClose={setMobileFiltersOpen}
        className="relative z-40 lg:hidden"
      >
        <DialogBackdrop className="fixed inset-0 bg-black/25" />

        <div className="fixed inset-0 z-40 flex">
          <DialogPanel className="relative ml-auto flex w-full max-w-xs flex-col overflow-y-auto bg-white pt-4 pb-6 shadow-xl">
            {/* HEADER */}
            <div className="flex items-center justify-between px-4">
              <h2 className="text-lg font-medium text-gray-900">Filters</h2>

              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 text-gray-400"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {/* MOBILE FILTERS */}
            <form className="mt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 px-4 py-4">
                <h2 className="text-lg font-semibold mb-4">Filters</h2>
                <FilterListIcon />
              </div>

              {/* MULTI SELECT FILTERS (Checkbox) */}
              {filters.map((section) => (
                <Disclosure
                  key={section.id}
                  as="div"
                  className="border-t border-gray-200 px-4 py-6"
                >
                  {({ open }) => (
                    <>
                      <DisclosureButton className="flex w-full items-center justify-between py-3">
                        <span className="font-medium text-gray-900">
                          {section.name}
                        </span>

                        {open ? (
                          <MinusIcon className="h-5 w-5" />
                        ) : (
                          <PlusIcon className="h-5 w-5" />
                        )}
                      </DisclosureButton>

                      <DisclosurePanel className="pt-4 space-y-4">
                        {section.options.map((option, idx) => (
                          <div
                            key={option.value}
                            className="flex items-center gap-3"
                          >
                            <input
                              type="checkbox"
                              value={option.value}
                              id={`${section.id}-${idx}`}
                              onChange={() =>
                                handleFilter(option.value, section.id)
                              }
                              className="h-4 w-4 border-gray-300 rounded"
                            />

                            <label
                              htmlFor={`${section.id}-${idx}`}
                              className="text-gray-600"
                            >
                              {option.label}
                            </label>
                          </div>
                        ))}
                      </DisclosurePanel>
                    </>
                  )}
                </Disclosure>
              ))}

              {/* SINGLE SELECT FILTERS (Radio) */}
              {singleFilters.map((section) => (
                <Disclosure
                  key={section.id}
                  as="div"
                  className="border-t border-gray-200 px-4 py-6"
                >
                  {({ open }) => (
                    <>
                      <DisclosureButton className="flex w-full items-center justify-between py-3">
                        <span className="font-medium text-gray-900">
                          {section.name}
                        </span>

                        {open ? (
                          <MinusIcon className="h-5 w-5" />
                        ) : (
                          <PlusIcon className="h-5 w-5" />
                        )}
                      </DisclosureButton>

                      <DisclosurePanel className="pt-4 space-y-4">
                        {section.options.map((option, idx) => (
                          <div
                            key={option.value}
                            className="flex items-center gap-3"
                          >
                            <input
                              type="radio"
                              name={section.id}
                              value={option.value}
                              id={`${section.id}-${idx}`}
                              onChange={(e) =>
                                handleRadioFilterChange(e, section.id)
                              }
                              className="h-4 w-4 border-gray-300"
                            />

                            <label
                              htmlFor={`${section.id}-${idx}`}
                              className="text-gray-600"
                            >
                              {option.label}
                            </label>
                          </div>
                        ))}
                      </DisclosurePanel>
                    </>
                  )}
                </Disclosure>
              ))}
            </form>
          </DialogPanel>
        </div>
      </Dialog>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="flex items-baseline justify-between border-b border-gray-200 pt-24 pb-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            New Arrivals
          </h1>

          <div className="flex items-center">
            {/* SORT */}
            <Menu as="div" className="relative inline-block text-left">
              <MenuButton className="group inline-flex text-sm font-medium text-gray-700 hover:text-gray-900">
                Sort
                <ChevronDownIcon className="ml-1 h-5 w-5 text-gray-400" />
              </MenuButton>

              <MenuItems className="absolute right-0 mt-2 w-40 rounded-md bg-white shadow-lg ring-1 ring-black/5">
                <div className="py-1">
                  {sortOptions.map((option) => (
                    <MenuItem key={option.name}>
                      <a
                        href={option.href}
                        className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100"
                      >
                        {option.name}
                      </a>
                    </MenuItem>
                  ))}
                </div>
              </MenuItems>
            </Menu>

            <button className="ml-5 p-2 text-gray-400">
              <Squares2X2Icon className="h-5 w-5" />
            </button>

            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="ml-4 p-2 text-gray-400 lg:hidden"
            >
              <FunnelIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <section className="pt-6 pb-24">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
            {/* DESKTOP FILTER */}
            <form className="hidden lg:block">
              <div className="flex items-center justify-between gap-2 ">
                <h2 className="text-lg font-semibold mb-4">Filters</h2>
                <FilterListIcon />
              </div>

              {/* MULTI SELECT FILTERS (Checkbox) */}
              {filters.map((section) => (
                <Disclosure
                  key={section.id}
                  as="div"
                  className="border-b border-gray-200 py-6"
                >
                  {({ open }) => (
                    <>
                      <DisclosureButton className="flex w-full items-center justify-between py-3 text-sm">
                        <span className="font-medium text-gray-900">
                          {section.name}
                        </span>

                        {open ? (
                          <MinusIcon className="h-5 w-5" />
                        ) : (
                          <PlusIcon className="h-5 w-5" />
                        )}
                      </DisclosureButton>

                      <DisclosurePanel className="pt-4 space-y-4">
                        {section.options.map((option, idx) => (
                          <div
                            key={option.value}
                            className="flex items-center gap-3"
                          >
                            <input
                              type="checkbox"
                              id={`${section.id}-${idx}`}
                              value={option.value}
                              onChange={() =>
                                handleFilter(option.value, section.id)
                              }
                              className="h-4 w-4 border-gray-300 rounded"
                            />

                            <label
                              htmlFor={`${section.id}-${idx}`}
                              className="text-sm text-gray-600"
                            >
                              {option.label}
                            </label>
                          </div>
                        ))}
                      </DisclosurePanel>
                    </>
                  )}
                </Disclosure>
              ))}

              {/* SINGLE SELECT FILTERS (Radio) */}
              {singleFilters.map((section) => (
                <Disclosure
                  key={section.id}
                  as="div"
                  className="border-b border-gray-200 py-6"
                >
                  {({ open }) => (
                    <>
                      <DisclosureButton className="flex w-full items-center justify-between py-3 text-sm">
                        <span className="font-medium text-gray-900">
                          {section.name}
                        </span>

                        {open ? (
                          <MinusIcon className="h-5 w-5" />
                        ) : (
                          <PlusIcon className="h-5 w-5" />
                        )}
                      </DisclosureButton>

                      <DisclosurePanel className="pt-4 space-y-4">
                        {section.options.map((option, idx) => (
                          <div
                            key={option.value}
                            className="flex items-center gap-3"
                          >
                            <input
                              type="radio"
                              name={section.id}
                              id={`${section.id}-${idx}`}
                              value={option.value}
                              onChange={(e) =>
                                handleRadioFilterChange(e, section.id)
                              }
                              className="h-4 w-4 border-gray-300"
                            />

                            <label
                              htmlFor={`${section.id}-${idx}`}
                              className="text-sm text-gray-600"
                            >
                              {option.label}
                            </label>
                          </div>
                        ))}
                      </DisclosurePanel>
                    </>
                  )}
                </Disclosure>
              ))}
            </form>

            {/* PRODUCTS */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 pt-4 pb-6">
                {mensKurtaData.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
